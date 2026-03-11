import pandas as pd
import networkx as nx
import numpy as np


def nx_from_neo4j(result, multi_label=True):
    def get_node_label(v):
        if multi_label:
            return {"labels": list(v.labels)}
        return {"_label": list(v.labels)[0]}

    G = result.graph()

    D = nx.DiGraph()

    D.add_nodes_from(
        [
            (str(v.element_id), {"_id": str(v.element_id), **get_node_label(v), **v})
            for v in G.nodes
        ]
    )

    D.add_edges_from(
        [
            (
                str(x.nodes[0].element_id),
                str(x.nodes[1].element_id),
                {**x, "type": x.type},
            )
            for x in G.relationships
        ]
    )

    return D


def nx_to_d3_dict(G, return_mapping):
    # node ids are replaced with contiguous integers to make more compatible with D3 graph visualization

    order = nx.spectral_ordering(G)
    mapping = dict(zip(order, range(len(G))))
    G_int = nx.relabel_nodes(G, mapping)

    data = {
        "nodes": [G.nodes[v] for v in order],
        "links": [{"source": u, "target": v} for u, v in G_int.edges()],
    }

    if return_mapping:
        return data, mapping
    return data


def get_similarity_matrix(data):
    n = np.array(data).max() + 1
    A = np.zeros((n, n), dtype="int")

    for row in data:
        for i in row:
            A[i, row] += 1

    return A + A.T


def node_ordering_spectral(data):
    A = get_similarity_matrix(data)
    return nx.spectral_ordering(nx.from_numpy_array(A))


def get_universal_data_structure(result, session):
    entities = {}
    relations = {}

    def record_entity_or_relation(cell):
        id = cell.element_id

        if id not in entities:
            d = {"_id": id, **cell}

            # may not be the best way to differentiate between entity or relation
            # is there a way to directly check the type?
            if hasattr(cell, "type"):
                d["_type"] = cell.type
                relations[id] = d

            if hasattr(cell, "labels"):
                d["_label"] = list(cell.labels)[0]
                entities[id] = d

        return id

    # contstruct a table of ids returned by the query
    # saves the properties of the entities returned in separate dictionaries
    hypergraph = pd.DataFrame(
        [
            {k: record_entity_or_relation(cell) for k, cell in row.items()}
            for row in result
        ]
    )

    mapping = {k: i for i, k in enumerate(list(entities) + list(relations))}

    get_all_links_query = f"""
        with {str(list(entities))} as ids
        match (u)
        where elementid(u) in ids
        match (u) -[e]-> (v)
        where elementid(v) in ids
        return u, v, e
    """

    # overwrite links with secondary query
    links = [
        {
            "source": mapping[r[0].element_id],
            "target": mapping[r[1].element_id],
            "_type": r[2].type,
            **r[2],
        }
        for r in session.run(get_all_links_query)
    ]

    data = {
        **hypergraph.map(mapping.get).to_dict(orient="split", index=False),
        "nodes": list(entities.values()) + list(relations.values()),
        "links": links,
        "num_entities": len(entities),
    }

    return data

def run_query_batch(session, *args):
    return [
        get_universal_data_structure(session.run(cql), session)
        for cql in args
    ]

def update_graph_from_uds(G, nodes, links, constants={}, **kwargs):

    def get_id(i):
        return nodes[i]['_id']
    
    def create_link(source, target, **kwargs):
        e = get_id(source), get_id(target)
        if G.has_edge(*e):
            G.get_edge_data(*e).update(constants)
        else:
            G.add_edge(*e, **constants, **kwargs)
    
    for d in nodes:
        v = d['_id']
        if v in G:
            G.nodes[v].update(constants)
        else:
            G.add_node(v, **constants, **d)

    for d in links:
        create_link(**d)

    return G

def create_dataframe_from_uds(columns, nodes, data, **kwargs):
    df = pd.DataFrame([
        [
            nodes[i]['_id']
            for i in row
        ]
        for row in data
    ], columns=columns)

    return df.set_index(df.apply(frozenset, axis=1))

def create_combined_data(fg_data, bg_data):
    fg_df = create_dataframe_from_uds(**fg_data)
    bg_df = create_dataframe_from_uds(**bg_data)
    
    bg_unique = list(set(bg_df.index).difference(fg_df.index))    

    fg_size = len(fg_df)
    bg_size = len(bg_df)
    overlap_size = bg_size - len(bg_unique)
        
    return pd.concat((fg_df, bg_df.loc[bg_unique]), axis=0), fg_size, fg_size - overlap_size

def run_and_combine_fgbg(driver, fg_cql, bg_cql):
    with driver.session() as session:
        fg_data, bg_data = run_query_batch(session, fg_cql, bg_cql)

        combined_data_df, end, start, = create_combined_data(fg_data, bg_data)
        
        G = nx.DiGraph()
        update_graph_from_uds(G, constants=dict(_foreground=True), **fg_data)
        update_graph_from_uds(G, constants=dict(_background=True), **bg_data)
        
        entities = set(
            v
            for v, d in G.nodes(data=True)
            if '_label' in d
        )
        
        relations = set(G).difference(entities)
        
        mapping = {
            k: i
            for i, k in enumerate(list(entities) + list(relations))
        }
        
        nodes = [G.nodes[k] for k in sorted(G, key=mapping.get)]
        links = [
            dict(source=mapping[u], target=mapping[v], **d)
            for u, v, d in G.edges(data=True)
        ]
        
        data = dict(
            **combined_data_df.map(mapping.get)\
                .to_dict(orient='split', index=False),
            nodes=nodes,
            links=links,
            num_entities=len(entities),
            foreground_end=end,
            background_start=start
        )

        return dict(foreground=fg_data, background=bg_data, combined=data)
        
