import json
import os
import importlib.resources

MODULE_PATH = importlib.resources.files(__package__)
QUERIES_FILE_NAME = "queries.json"
VERSION_FILE_NAME = "version.txt"


def get_json_from_file(file_handle):
    json_content = json.load(file_handle)
    file_handle.close()

    json_list = []

    if isinstance(json_content, list):
        json_list = json_content

    return json_list


def get_queries_file_path(queries_path):
    return os.path.join(queries_path, QUERIES_FILE_NAME)


def load_saved_queries(queries_path):
    queries_file_path = get_queries_file_path(queries_path)

    #
    # queries_file_path is the location of a local, updatable copy of the queries json file.
    # That's the file location where updates to the query history are saved. If it doesn't
    # exist yet, the queries are instead loaded from the queries json master file in the
    # module install location. The local, updatable copy will then be created the first
    # time save_updated_queries is called.
    #
    if not os.path.exists(queries_file_path):
        queries_file_path = os.path.join(
            MODULE_PATH, "assets", "data", QUERIES_FILE_NAME
        )

    try:
        file_handle = open(queries_file_path, mode="r", encoding="utf-8")

    except FileNotFoundError:
        queries_file_path = None

    if queries_file_path is not None:
        json_content = get_json_from_file(file_handle)
    else:
        json_content = []

    return json_content


def save_updated_queries(updatedQueries, queries_path):
    if isinstance(updatedQueries, list):
        queries_file_path = get_queries_file_path(queries_path)

        with open(queries_file_path, "w") as f:
            json.dump(updatedQueries, f)


def read_text_from_file():
    with open("myfile.txt", "r") as file:
        content = file.read()


def load_version_info():
    version_file_path = os.path.join(MODULE_PATH, "assets", VERSION_FILE_NAME)

    try:
        file_handle = open(version_file_path, mode="r", encoding="utf-8")

    except FileNotFoundError:
        version_file_path = None

    if version_file_path is not None:
        content = file_handle.read()
    else:
        content = ""

    return content
