# TKG Dash Prototype — Setup Guide

TKG Dash Prototype is a prototype UI for temporal knowledge graph visualizations.
The app connects to a Neo4j graph database and renders interactive visualizations in the browser.

---

## Prerequisites

Install the following before starting:

- **Python 3.12** — [python.org/downloads](https://www.python.org/downloads/)
- **Node.js v18+** — [nodejs.org](https://nodejs.org/en/download/)
- **Docker** — [docs.docker.com/get-docker](https://docs.docker.com/get-docker/)

---

## First-Time Setup

Run these steps once after extracting the zip file.
All commands must be run from inside the `tkg_prototype-main` directory.

```bash
cd tkg_prototype-main
```

### Step 1 — Install Python dependencies

```bash
pip install -e .
```

This installs the `tkg_dash_prototype` package and all required Python libraries
(neo4j, dash, pandas, scipy, networkx, etc.).

### Step 2 — Install Node.js dependencies

```bash
npm install
```

> The build output (JS bundles, generated Python/R/Julia files) is already included
> in this zip, so you do **not** need to run `npm run build` unless you modify the
> front-end source code.

### Step 3 — Set up Neo4j with Docker (one-time)

The app requires a Neo4j 5.12.0 database loaded with the VAST 2014 dataset.

#### 3a. Load the database dump into a Docker volume

```bash
# Copy dump to a temp location with the expected filename
cp neo4j/vast2014.dump /tmp/neo4j.dump

# Load the dump into a named Docker volume using a temporary container
docker run --rm \
  -v neo4j-tkg-data:/data \
  -v /tmp:/backups \
  neo4j:5.12.0 \
  neo4j-admin database load neo4j --from-path=/backups --overwrite-destination=true
```

#### 3b. Start the Neo4j container

```bash
docker run -d \
  --name neo4j-tkg \
  -p 7474:7474 \
  -p 7687:7687 \
  -v neo4j-tkg-data:/data \
  -e NEO4J_AUTH=neo4j/vastvast \
  -e 'NEO4J_PLUGINS=["apoc"]' \
  -e NEO4J_dbms_security_procedures_unrestricted=apoc.* \
  neo4j:5.12.0
```

Wait about **60 seconds** for Neo4j to fully start before continuing.

You can verify Neo4j is ready by opening `http://localhost:7474` in your browser
(login: `neo4j` / `vastvast`).

### Step 4 — Run the app

```bash
python -m tkg_dash_prototype
```

Open the app in your browser: **http://127.0.0.1:8051/**

---

## After a Reboot

The Neo4j container and its data persist in Docker. After the machine restarts,
run these two commands from inside `tkg_prototype-main`:

```bash
# Restart the Neo4j database container (data is preserved in the Docker volume)
docker start neo4j-tkg

# Wait ~30 seconds, then start the app
python -m tkg_dash_prototype
```

Open in browser: **http://127.0.0.1:8051/**

---

## Rebuilding the Front End (optional)

Only needed if you modify the React/JS source code under `src/`.

```bash
npm run build
```

---

## Running Storybook (optional)

Storybook lets you view and test UI components in isolation without Neo4j.

```bash
npm run storybook
```

Opens automatically at **http://localhost:6006/**

---

## Neo4j Connection Details

| Setting  | Value                     |
|----------|---------------------------|
| URL      | `neo4j://localhost:7687`  |
| Username | `neo4j`                   |
| Password | `vastvast`                |
| Browser  | http://localhost:7474     |

---

## What's in the Zip

| Path                              | Description                              |
|-----------------------------------|------------------------------------------|
| `src/`                            | React/JS source code                     |
| `tkg_dash_prototype/`             | Python package + built JS bundles        |
| `tkg_dash_prototype/TkgDashPrototype.py` | Auto-generated Python component   |
| `R/tkgDashPrototype.R`            | Auto-generated R component               |
| `src/TkgDashPrototype.jl`         | Auto-generated Julia component           |
| `deps/`                           | Webpack build output (static assets)     |
| `neo4j/vast2014.dump`             | Neo4j database dump (VAST 2014 dataset)  |
| `package.json`                    | Node.js package config                   |
| `pyproject.toml` / `setup.py`     | Python package config                    |
| `webpack.config.js`               | Webpack bundler config                   |

> `node_modules/` and Python site-packages are **not** included — they are
> installed via `npm install` and `pip install -e .` respectively.
