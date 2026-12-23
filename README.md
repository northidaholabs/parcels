# Latah parcels

A map of land parcels in Latah County, Idaho. Tap a parcel to see the owner on record, site address, parcel number, acreage and assessed value. Search by address or parcel number.

Live at https://parcels.northidaholabs.com

## How it works

One file, `index.html`. It reads live from Latah County's public map server (`gis.latah.id.us`) each time you tap or search. Nothing is copied or stored here.

- It asks only for the fields it shows. Owner mailing addresses are never requested.
- There is no search by owner name.
- Parcel lines are a reference drawing, not a survey. For a boundary, use the recorded deed and records of survey.

## Run it locally

```bash
python3 -m http.server 5195
```

Then open http://127.0.0.1:5195

## Deploy

GitHub Pages serves `main`. Pushing is the deploy.
