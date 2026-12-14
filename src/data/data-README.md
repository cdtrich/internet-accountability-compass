# Data Folder

## Data Loaders (R Scripts)

These scripts generate data files when Observable Framework runs:

- **dfiFull.csv.R** → Generates `dfiFull.csv` (full dataset with all indicators, with
  provenance from `Internet-Accountability-Index-Provenance.xlsx`)
- **dfiCardinal.csv.R** → Generates `dfiCardinal.csv` (cardinal/pillar aggregated data)
- **sources.csv.R** → Generates `sources.csv` (reference sources). It reads a Google Sheet
  (`read_sheet`), so it needs network access, and it also writes a copy to `sources.csv` in
  the repository root.
- **country_names.R** → Not a loader: the short country names used on the site, sourced by
  the two dfi loaders (the workbook keeps the long names).

## Source Data Files

### Excel Files (Main Data)
- `Internet-Accountability-Index-V3.0.xlsx` - Main data source (data 2020 to 2026), read by
  dfiFull.csv.R and dfiCardinal.csv.R; also the file behind "Download the dataset" on the
  Methodology page
- `Internet-Accountability-Index-Provenance.xlsx` - Source edition per indicator (sheet
  "Indicators") and per-year exceptions (sheet "Exceptions"), read by dfiFull.csv.R
- `Internet_Accountability_IndexV6.xlsx` - Previous main source (2025 data; keep for reference,
  not read by any loader)
- `Internet_Accountability_Index-V2.1.xlsx`, `Sources-sep24.xlsx` - Older files, not read by
  any loader

### Other files
- `sources/` - Methodological notes (PDF, xlsx) linked from the Methodology page, and source
  PDFs
- `perspectives/` - PDFs linked from Perspectives posts
- `wsis-mapping.csv` - WSIS/GDC mapping for the chart on the Perspectives page

### GeoJSON Files (Map Boundaries)
These files are needed for map visualizations:

- **CNTR_RG_20M_2024_4326.json**, **CNTR_RG_60M_2024_4326.json** - Country boundaries (2024, GISCO)
- **COAS_RG_20M_2016_4326.json**, **COAS_RG_60M_2016_4326.json** - Coastlines (2016, GISCO)
- The 10M versions of both are not used by any page

**Source:** [GISCO - Eurostat's Geographic Information System](https://ec.europa.eu/eurostat/web/gisco/geodata/reference-data/administrative-units-statistical-units)

## How Data Loaders Work

When you run `npm run dev` or `npm run build`, Observable Framework:
1. Detects `.R` files with output extensions (e.g., `.csv.R`, `.json.R`)
2. Executes them using R
3. Caches the output in `.observablehq/cache/data/`
4. Makes the generated files available to your markdown pages

A loader runs again only when its script is newer than the cached output: changing the
workbook alone does not trigger it. After changing a workbook, see DEV_NOTES.md ("Data
refresh") in the repository root.

## Adding New Data Sources

To add a new data loader:
1. Create a file named `outputname.extension.R` (e.g., `mydata.csv.R`)
2. Make sure it outputs to stdout using `cat()`
3. Reference it in markdown with `FileAttachment("./data/outputname.extension")`

## Notes

- Data loaders run automatically when you start the dev server
- To force a reload, run `npm run clean` then `npm run dev`
- R must be installed with required packages (dplyr, tidyr, readr, readxl, stringr,
  purrr, here, googlesheets4)
