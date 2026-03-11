from neo4j import GraphDatabase
import pandas as pd
from datetime import date
import tkg_dash_prototype.utils as utils
import networkx as nx
from dash import no_update
import json


def get_time_encodings(driver):
    query = """
    MATCH (n)
    UNWIND keys(n) AS key
    WITH n, key, n[key] AS value
    WHERE value IS NOT NULL AND value =~ '\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}'
    WITH datetime({ epochMillis: apoc.date.parse(value, 'ms', 'yyyy-MM-dd HH:mm:ss') }) AS dt
    WITH date(dt) AS date, dt.hour AS hour
    RETURN date, hour, count(*) AS count
    ORDER BY date, hour
    """

    with driver.session() as session:
        result = session.run(query)

        records = []
        for record in result:
            neo4j_date = record["date"]
            if isinstance(neo4j_date, date):
                py_date = neo4j_date.iso_format()
            else:
                py_date = neo4j_date

            records.append(
                {"date": py_date, "hour": record["hour"], "count": record["count"]}
            )

        df = pd.DataFrame(records)
        json_str = df.to_json(orient="records", date_format="iso", default_handler=str)
        data = json.loads(json_str)

        return data


def run_app_query(query, driver):
    result = None
    error = None

    pd.options.mode.chained_assignment = None  # default='warn'
    if query != None:

        cql = query["cql"]
        type = query["type"]
        key = query["key"]

        if cql != "":
            if key == "graph":
                try:
                    with driver.session() as session:
                        valid_query = True
                        try:
                            r = session.run(cql)
                        except:
                            error = {
                                "message": "Unable to run. The query wasn't valid. ",
                                "key": key,
                            }
                            valid_query = False

                        if valid_query:
                            data = utils.get_universal_data_structure(r, session)
                            result = {
                                "data": data,
                                "key": key,
                            }
                except:
                    error = {
                        "message": "Unable to run the query. The supported format of returned data is a table of objects. Be sure to avoid aggregation operations such as 'collect,' 'mean,' and 'distinct' that return data in a different format.",
                        "key": key,
                    }

            elif key == "schemaQuery":
                try:
                    with driver.session() as session:
                        r = session.run(cql)
                        schema = utils.result_map_to_schema(r)

                    result = {"data": schema, "key": key}

                except:
                    error = {"message": "Unable to run schema query", "key": key}

            elif key == "schemaTypesQuery":
                try:
                    with driver.session() as session:
                        r = session.run(cql)
                        schema = utils.result_map_to_schema_types(r)

                    result = {"data": schema, "key": key}

                except:
                    error = {"message": "Unable to run schema types query", "key": key}

    if result != None or error != None:
        return [result, error]
    else:
        return [no_update, no_update]
