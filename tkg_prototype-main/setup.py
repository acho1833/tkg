import json
from setuptools import setup, find_packages
from pathlib import Path

here = Path(__file__).parent
with open("package.json") as f:
    package = json.load(f)
long_description = (here / "README.md").read_text()

package_name = package["name"].replace(" ", "_").replace("-", "_")

setup(
    name=package_name,
    version=package["version"],
    author=package["author"],
    packages=find_packages(include=[package_name, f"{package_name}.*"]),
    include_package_data=True,
    package_data={package_name: ["assets/images/*.png"]},
    license=package["license"],
    description=package.get("description", package_name),
    long_description=long_description,
    long_description_content_type="text/markdown",
    install_requires=[
        "neo4j==5.19.0",
        "networkx==3.2.1",
        "scipy==1.13.1",
        "pandas==2.2.1",
        "dash==2.16.1",
        "pyyaml==6.0.1",
        "jinja2==3.1.3",
    ],
    classifiers=[
        "Framework :: Dash",
    ],
)
