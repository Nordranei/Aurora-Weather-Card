# Aurora Weather Card v1.4.3

- Fix #2: selected coordinates and time zone take precedence over weather entity metadata for local sun times. The forecast source stays unchanged.
- Show polar night and midnight sun in all six languages. The dynamic background follows the local solar altitude.
- Calculate sunrise and sunset independently for the current local day. A dash indicates a missing event. Home Assistant sun times are used only when no valid coordinates are available in entity mode.

Solar times are estimates for a clear horizon. Local terrain can affect visible sunrise and sunset.
