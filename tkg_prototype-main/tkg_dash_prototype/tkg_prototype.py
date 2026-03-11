from tkg_dash_prototype import TkgDashPrototype
from dash import Dash, callback, html, Input, Output, dcc, State, no_update
from neo4j import GraphDatabase
import tkg_dash_prototype.query as query_utils
from tkg_dash_prototype.assets_manager import (
    load_saved_queries,
    save_updated_queries,
    load_version_info,
)


# TODO: use Dash Enterprise App Manager to store db password as environment variable instead
driver = GraphDatabase.driver("neo4j://localhost:7687", auth=("neo4j", "vastvast"))
timeRangeEncodings = query_utils.get_time_encodings(driver)


def tkg_dash_prototype(queries_path):
    app = Dash(__name__)

    version_info = load_version_info()

    app.layout = html.Div(
        [
            TkgDashPrototype(
                id="tkg_prototype",
                query=None,
                result=None,
                error=None,
                timeRangeEncodings=timeRangeEncodings,
                savedQueries=[],
                loadSavedQueriesTrigger=False,
                versionInfo=version_info,
            ),
            dcc.Store(id="stored_queries_path", data=queries_path),
        ]
    )

    app.run_server(debug=False, port=8051)


@callback(
    Output("tkg_prototype", "result"),
    Output("tkg_prototype", "error"),
    Input("tkg_prototype", "query"),
    prevent_initial_call=True,
)
def run_query(query):
    return query_utils.run_app_query(query, driver)


@callback(
    Output("tkg_prototype", "loadSavedQueriesTrigger"),
    Output("tkg_prototype", "savedQueries", allow_duplicate=True),
    Input("tkg_prototype", "loadSavedQueriesTrigger"),
    State("stored_queries_path", "data"),
    prevent_initial_call=True,
)
def load_saved_queries_from_file(trigger, queries_path):

    if trigger:
        saved_queries = load_saved_queries(queries_path)
        return [
            False,  # reset the trigger
            saved_queries,  # return the saved queries
        ]
    else:
        return no_update


@callback(
    Output("tkg_prototype", "updatedQueries"),
    Output("tkg_prototype", "savedQueries"),
    Input("tkg_prototype", "updatedQueries"),
    State("stored_queries_path", "data"),
    prevent_initial_call=True,
)
def update_saved_queries(updated_queries, queries_path):

    save_updated_queries(updated_queries, queries_path)

    return [
        None,  # clear the updated queries param
        updated_queries,  # return the updated queries as the new saved queries
    ]
