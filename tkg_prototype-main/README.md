# TKG Dash Prototype

TKG Dash Prototype is a prototype UI for temporal graph visualizations.

## Installation

### Set up environment

-   Set up a Python environment.
    -   Recommended: use [conda](https://www.anaconda.com/download) for easiest package management.
    -   Create environment: `conda create -n tkgenv python=3.12`
    -   Activate environment: `conda activate tkgenv`

### Install wheel file (optional)

-   Move or copy the wheel file into the current directory.
-   Install packages from wheel: `pip install tkg_dash_prototype-{version}-{date}-py3-none-any.whl`
    -   Note: not necessary if you have the original code stored in `tkg_dash_prototype`.
-   Run interface: `python -m tkg_dash_prototype`
-   Open in browser: `http://127.0.0.1:8051/`

### Development (optional)

When debugging the code, you may need to install or rebuild the Node environment to update the front-end code.

-   Download [Node.js](https://nodejs.org/en/download/prebuilt-installer) and install locally.
-   Install the TKG package as a Python development module: `pip install -e .`
-   Install Node dependencies: `npm install`
-   Build environment: `npm run build`
-   Start the app: `python -m tkg_dash_prototype`
-   Open in browser: `http://127.0.0.1:8051/`

## After a Reboot

If the machine has been restarted, run these two commands from the `tkg_prototype-main` directory to get everything back up:

```bash
# 1. Restart the Neo4j database container (data is preserved in the Docker volume)
docker start neo4j-tkg

# 2. Start the app
python -m tkg_dash_prototype
```

Then open the app in your browser at `http://127.0.0.1:8051/`

---

## Neo4j

The app must interface with a Neo4j database.

-   Install [Neo4j Desktop](https://neo4j.com/docs/desktop-manual/current/installation/download-installation/).
    -   The Neo4j version should be 5.12.0.
-   Create a Neo4j project and add a database using the `neo4j/vast2014.dump` file.
-   Set the user as `neo4j` and the user password as `vastvast`.
-   Add the APOC plugin to the Neo4j project.
-   Start the Neo4j project.
-   Make sure the database connection is available at `neo4j://localhost:7687`.

## Developer notes

### Storybook

Demo versions of UI components can be run independently of the full app and Neo4j database using [Storybook](https://storybook.js.org/)

-   Run Storybook: `npm run storybook`
-   The browser will automatically open and load the component stories at `http://localhost:6006/`

### Create a wheel file:

1. Build your code:
    ```
    $ npm run build
    ```
2. Create a Python distribution

    ```
    $ python setup.py bdist_wheel
    ```

    This will create a wheel distribution in the generated `dist/` folder.
    See [PyPA](https://packaging.python.org/guides/distributing-packages-using-setuptools/#packaging-your-project)
    for more information.

3. Test your wheel file by copying it into a new environment and installing it locally:
    ```
    $ pip install tkg_dash_prototype-{version}-{date}-py3-none-any.whl
    ```
