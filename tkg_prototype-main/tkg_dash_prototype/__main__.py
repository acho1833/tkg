import tkg_dash_prototype.tkg_prototype as prototype
import argparse

if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        prog="TkgDash", description="Explore temporal data with helpful visualizations"
    )

    parser.add_argument("-q", "--queries_path", default=".")
    args = parser.parse_args()

    queries_path = args.queries_path

    prototype.tkg_dash_prototype(queries_path)
