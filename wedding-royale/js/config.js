// Royale - the invitation's config: the single source of truth for everything
// a host can edit. Loads their saved edits over the template defaults and
// exposes the shared helpers render.js / editor.js / ceremonies.js use.
//
// Modes (from the URL), as papercut and rose-invitation:
//   ?edit=1     - the host edits the invitation in place
//   ?preview=1  - the host previews it as a guest sees it
//   (nothing)   - the final invitation; ?to=Guest%20Name personalises it
(function () {
  const params = new URLSearchParams(location.search);
  const mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';

  // Trial (?trial=1) - the "try before you buy" sandbox on the marketplace.
  // The shopper gets the real editor, but only the opening card is unlocked:
  // the invocation and the couple's names. Everything past them is visible and
  // locked - enough to prove the experience, not enough to walk away with a
  // finished invitation. TRIAL_EDITABLE is the whole allowlist, and canEdit
  // below is the only thing that consults it.
  const trial = false;
  const TRIAL_EDITABLE = ['invocation.religion', 'brideName', 'groomName'];

  // The trial gets its own storage key: it still has to persist (tapping
  // Preview navigates the page and the config is re-read on load), but it must
  // not write over the real key, or a shopper's trial edits would bleed into
  // the marketplace preview everyone else sees.
  const STORAGE_KEY = trial ? 'royaleTrialConfig' : 'royaleConfig';

  // ---- Opening invocation ----------------------------------------------
  // The same table papercut and rose-invitation offer, so a host meets the
  // identical choice in every template. Add a tradition, script or symbol in
  // one and add it to the others.
  const SYMBOLS = [
    { id: 'ganesha', label: 'Ganesha', src: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyBpZD0iTGF5ZXJfMiIgZGF0YS1uYW1lPSJMYXllciAyIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzAgMTcwIj4KICA8ZGVmcz4KICAgIDxzdHlsZT4KICAgICAgLmNscy0xIHsKICAgICAgICBmaWxsOiAjM2IyNDE2OwogICAgICB9CgogICAgICAuY2xzLTEsIC5jbHMtMiB7CiAgICAgICAgc3Ryb2tlLXdpZHRoOiAwcHg7CiAgICAgIH0KCiAgICAgIC5jbHMtMiB7CiAgICAgICAgZmlsbDogIzNhMjQxNzsKICAgICAgfQogICAgPC9zdHlsZT4KICA8L2RlZnM+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNTUuMTYsODMuNDVsLjY3LTEuNTJjLjI0LS41NC4xNy0yLjE3LS41OC0zLjctLjM5LS44LTEuMDktMS44LTIuMi0yLjA4LTMuNDUtLjg2LTcuOTctNS40LTkuNzItOC44OC0xLjIzLTIuNDYtMS4xMy02Ljk2LTEuMDQtMTAuOTIuMDQtMS43NS4wOC0zLjQtLjAyLTQuNS0uMjQtMi42OC0zLTYuNS00LjA1LTcuNzRsLTEuMDctMS4yNywxLjYzLS4zNWMxNS40LTMuMjgsMjIuMjUsMy44OCwyNC44OSw4LjE3LDIuOTMtOS4xNSwxNi43LTEwLjA1LDE2Ljg1LTEwLjA2LjU1LS4wMiwxLjAyLjM5LDEuMDUuOTQuMDMuNTUtLjM5LDEuMDItLjk0LDEuMDYtLjE1LDAtMTUuMTYsMS0xNS41LDExLjMxbC0uMiw2LjA2LTEuNzUtNS44MWMtLjE3LS41NS00LjI3LTEzLjE0LTIyLjQxLTEwLjAyLDEuMjYsMS43MywzLjI1LDQuODcsMy40OSw3LjUzLjExLDEuMjIuMDcsMi45Mi4wMyw0LjcyLS4wOCwzLjU1LS4xOCw3Ljk2LjgzLDkuOTgsMS42NSwzLjMxLDUuODIsNy4xOSw4LjQxLDcuODQsMS40NS4zNiwyLjY5LDEuNDgsMy41MSwzLjE0LjU5LDEuMjEuOTEsMi42LjksMy43NiwyLjI4LS41NCw2LjktMi4zNCw4LjEtOC4yMS4xMS0uNTQuNjQtLjg5LDEuMTgtLjc4LjU0LjExLjg5LjY0Ljc4LDEuMTgtMS44OCw5LjIyLTExLjEsMTAuMDEtMTEuMiwxMC4wMmwtMS42Ni4xMloiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xMTMuNzMsODMuNDVsLTEuNjYtLjEyYy0uMDksMC05LjMxLS44LTExLjItMTAuMDItLjExLS41NC4yNC0xLjA3Ljc4LTEuMTguNTQtLjExLDEuMDcuMjQsMS4xOC43OCwxLjE5LDUuODEsNS44Miw3LjY0LDguMSw4LjIsMC0xLjE2LjMxLTIuNTQuOS0zLjc1LjgyLTEuNjYsMi4wNi0yLjc4LDMuNTEtMy4xNCwyLjU5LS42NSw2Ljc2LTQuNTMsOC40MS03Ljg0LDEuMDEtMi4wMi45MS02LjQzLjgzLTkuOTgtLjA0LTEuOC0uMDgtMy41MS4wMy00LjcyLjI0LTIuNjcsMi4yNC01LjgsMy40OS03LjUzLTE4LjE1LTMuMTItMjIuMjQsOS40Ny0yMi40MSwxMC4wMmwtMS43NSw1LjcxLS4yLTUuOTdjLS4zNS0xMC4zMS0xNS4zNS0xMS4zLTE1LjUtMTEuMzEtLjU1LS4wMy0uOTctLjUtLjk0LTEuMDYuMDMtLjU1LjUxLS45NiwxLjA1LS45NC4xNSwwLDEzLjkyLjkxLDE2Ljg1LDEwLjA2LDIuNjQtNC4yOSw5LjUtMTEuNDUsMjQuODktOC4xN2wxLjYyLjM1LTEuMDcsMS4yN3MtMy43Niw0LjUzLTQuMDUsNy43NGMtLjEsMS4xLS4wNiwyLjc1LS4wMiw0LjUuMDksMy45Ni4xOSw4LjQ2LTEuMDQsMTAuOTItMS43NCwzLjQ4LTYuMjcsOC4wMi05LjcyLDguODgtMS4xMS4yOC0xLjgxLDEuMjgtMi4yLDIuMDgtLjc1LDEuNTItLjgxLDMuMTUtLjU4LDMuN2wuNjcsMS41MloiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik02NC4yOCw1OS4zNWMxLjM3LDgsMy41OCwxNS45NSw5LjMyLDIxLjk2LTcuNzYtMy44NS0xMC44Ny0xMy44NC05LjMyLTIxLjk2aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzMuNiw3NS44MmMuNywzLjcyLjI2LDcuNTktMS4wMiwxMS4xNC0uODQsMy41NS0uOTYsNy4zMi0uNzQsMTAuOTYuMzEsMy40OC43OCw3LjMzLDIuOTIsMTAuMTQsMi4xNSwyLjg0LDUuMTIsNS4wNCw4LjQ4LDYuMTksNi42OCwyLjY1LDE1LjE0LS4wNywxNi4xMi03Ljg5LjY4LTQuMi0yLjY3LTkuMzItNy4zLTguMTYtMS41Ny41LTIuODcsMi41Mi0xLjk3LDQuMTIuNC43OSwxLjM1LDEuMjgsMi4yOSwxLjA4LS45LjMtMS45OS0uMDgtMi41NC0uOTItMS4xOS0xLjc5LjExLTQuMjEsMS45Ni00Ljk4LDEuNDUtLjYsMy4wNC0uMzMsNC40NC4xOSw1LjM5LDIuNDEsNS45NywxMC4wOCwyLjY1LDE0LjQ1LTcuNzIsMTAuNDctMjUuODMsMy4yMS0yNy45My04LjQyLTEuMTEtNS42NC0uODctMTEuNDkuNzEtMTcuMDMsMS41Ni0zLjQxLDIuMjEtNy4xMSwxLjk1LTEwLjg2aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTMsNzQuMjhjMS4xMiwzLjk0LjMyLDguMzEtMS41OCwxMS45Mi0uOTQsMS44My0yLjE3LDMuMzQtMy4xLDUuMTMtMi4xNiw0LjA5LTUuODgsMTEuNzYtMS4wNiwxNS4xMSwzLjI5LDIuMSw4LjQuNzksNy4yNy0zLjk0LDIuMzMsNS4xOC00LjEzLDcuNTctOC4wNSw1LjI5LTYuMjktMy43Ni0yLjY4LTEyLjUzLjIxLTE3LjQxLDEuMDUtMS43NywyLjM4LTMuMzcsMy4zOC00Ljk1LDIuMDYtMy4zLDMuMTktNy4yMSwyLjkzLTExLjE1aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNDkuOTIsNDcuNzRjOC4xNCwxLjU2LDE3LjQzLDkuNSwxMS40NywxOC4wOS0uMDYuMDgtLjIuMDMtLjE5LS4wNywxLjM2LTkuMzktMi44OS0xNC40OC0xMS4zNC0xNy44Mi0uMTEtLjAzLS4wNy0uMjIuMDUtLjE5aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMTE5LjgyLDQ3LjUyYy04LjQ2LDMuMzUtMTIuNyw4LjQ0LTExLjM0LDE3LjgzLjAyLjEtLjEzLjE2LS4xOS4wNy00LjQzLTYuMjQtLjM1LTEyLjg4LDUuNjgtMTUuOTcsMS44NS0uOTUsMy43OC0xLjY5LDUuNzktMi4xMi4xMi0uMDIuMTcuMTUuMDUuMTloMFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik02My4yNiw0OS4zMWMtLjQ5LDAtLjg5LS4zNS0uOTgtLjgxLS4zOS0xLjU5LTEuNzgtOS40LDYuNzYtMTQuNzIuMTgtLjExLjM3LS4yMy41Ny0uMzQsMi45OC0xLjczLDYuODQtMywxMS40NS0zLjc4LjU0LS4wOSwxLjA2LjI4LDEuMTUuODIuMDkuNTQtLjI4LDEuMDYtLjgyLDEuMTUtNC4zNy43NC04LDEuOTMtMTAuNzgsMy41NC0uMTguMS0uMzUuMi0uNTEuMzEtNy4yMSw0LjQ5LTYuMzIsMTAuNzItNS44OCwxMi41MmwuMDQuM2MwLC41NS0uNDUsMS0xLDFaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMTA1LjgsNDkuMzFjLS41NSwwLTEtLjQ1LTEtMSwwLS4wOC4wMi0uMjMuMDQtLjMuNDQtMS44LDEuMzMtOC4wNC01Ljg4LTEyLjUyLS4xNy0uMS0uMzQtLjIxLS41MS0uMzEtMi43OC0xLjYxLTYuNDEtMi44LTEwLjc4LTMuNTQtLjU0LS4wOS0uOTEtLjYxLS44Mi0xLjE1cy42MS0uOTEsMS4xNS0uODJjNC42MS43OCw4LjQ2LDIuMDUsMTEuNDUsMy43OC4xOS4xMS4zOC4yMy41Ny4zNCw4LjU3LDUuMzMsNy4xNCwxMy4xOCw2Ljc2LDE0LjdoMGMtLjA4LjQ3LS40OS44My0uOTguODNaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzAuMSwzNS4zYy0uNTUsMC0uOTktLjQ0LTEtLjk5LDAtLjE1LS4wMS0zLjc5LDMuMDMtNi44NywyLjY5LTIuNzIsNi44My00LjEsMTIuMzItNC4xLjU1LDAsMSwuNDUsMSwxcy0uNDUsMS0xLDFjLTQuOTEsMC04LjU3LDEuMTctMTAuODcsMy40OC0yLjQ2LDIuNDYtMi40OCw1LjQ0LTIuNDgsNS40NywwLC41NS0uNDQsMS0uOTksMS4wMWgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTk4Ljc5LDM1LjNoLS4wMWMtLjU1LDAtLjk5LS40Ni0uOTktMS4wMSwwLS4wNi0uMDMtMy4wMi0yLjQ4LTUuNDctMi4zLTIuMzEtNS45Ni0zLjQ4LTEwLjg3LTMuNDgtLjU1LDAtMS0uNDUtMS0xcy40NS0xLDEtMWM1LjQ5LDAsOS42MywxLjM4LDEyLjMyLDQuMSwzLjA0LDMuMDcsMy4wMyw2LjcxLDMuMDMsNi44NywwLC41NS0uNDUuOTktMSwuOTlaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzYuMTIsMjYuODlzLS4wNiwwLS4wOSwwYy0uNTUtLjA1LS45NS0uNTQtLjktMS4wOSwwLS4wOC44NS03Ljk4LDkuMzItNy45OC41NSwwLDEsLjQ1LDEsMXMtLjQ1LDEtMSwxYy02LjY3LDAtNy4zLDUuOTItNy4zMyw2LjE3LS4wNS41Mi0uNDguOTEtMSwuOTFaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTIuODYsMjYuODljLS41MSwwLS45NS0uMzktLjk5LS45LS4wMy0uMjctLjcxLTYuMTctNy4zMy02LjE3LS41NSwwLTEtLjQ1LTEtMXMuNDUtMSwxLTFjOC40NywwLDkuMzEsNy45MSw5LjMyLDcuOTkuMDUuNTUtLjM1LDEuMDQtLjksMS4wOS0uMDMsMC0uMDYsMC0uMDksMFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik04My4zNCw0NC4xN2MtLjA2LDAtLjEyLS4wMS0uMTgtLjAzLS4wNC0uMDItNC4zOC0xLjcyLTMuMjktNi41NC40MS0xLjgyLDEuMTctMi42NCwxLjktMy40My44My0uOSwxLjctMS44NCwyLjE4LTQuNTUuMDUtLjI3LjMxLS40NS41OC0uNC4yNy4wNS40NS4zMS40LjU4LS41NCwyLjk5LTEuNTQsNC4wOC0yLjQzLDUuMDUtLjcuNzYtMS4zLDEuNDItMS42NiwyLjk3LS45LDMuOTYsMi41Miw1LjMyLDIuNjcsNS4zOC4yNi4xLjM5LjM5LjI5LjY1LS4wOC4yLS4yNy4zMi0uNDcuMzJaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODUuNTUsNDQuMTdjLS4yLDAtLjM5LS4xMi0uNDctLjMyLS4xLS4yNi4wMy0uNTUuMjktLjY1LjE1LS4wNiwzLjU3LTEuNDIsMi42Ny01LjM4LS4zNS0xLjU2LS45Ni0yLjIyLTEuNjYtMi45OC0uODktLjk2LTEuODktMi4wNS0yLjQzLTUuMDUtLjA1LS4yNy4xMy0uNTMuNC0uNTguMjYtLjA1LjUzLjEzLjU4LjQuNDksMi43MSwxLjM1LDMuNjQsMi4xOCw0LjU1LjczLjc5LDEuNDgsMS42MSwxLjksMy40MywxLjEsNC44Mi0zLjI1LDYuNTItMy4yOSw2LjU0LS4wNi4wMi0uMTIuMDMtLjE4LjAzWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTkwLjMsODYuNTljMS42NywyLjA3LDQuMTQsMy4yNyw2Ljc1LDMuMzUsMCwwLS41MSwxLjI1LS41MSwxLjI1LTEuMDctLjg5LTEuOTYtMS44OC0yLjU5LTMuMTMtMy41OS03LjAzLDUuODMtMTAuODQsNy45My0xNi41MiwxLjA0LTIuMTgsMS42OS00LjU5LDIuMzItNy4wMi4xOSw1LjA5LTEuNDUsMTAuNDQtNS4xNCwxNC4wOS0xLjM2LDEuNTUtMi44OSwzLTMuNzIsNC44Ni0uODYsMi4yOC4zMSw0LjgxLDIuMSw2LjYzLDAsMCwxLjU1LDEuNTcsMS41NSwxLjU3bC0yLjA3LS4zMWMtMi44MS0uMzgtNS40OS0yLjE2LTYuNjItNC43NmgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTY5Ljk4LDg2LjQ1Yy0uNDgsMC0uOC0uMDgtLjgxLS4wOWwtLjM3LS4xdi0yLjY0bC42Mi4xNmMuMzkuMDgsMS4zOS0xLjY1LDIuMDEtMy45Ny4wNy0uMjcuMzQtLjQyLjYxLS4zNS4yNy4wNy40Mi4zNS4zNS42MS0uMzYsMS4zNC0xLjI4LDQuMjEtMi42LDQuNjV2Ljc0Yy43My4wNiwyLjI1LS4xMSwzLTIuNC4wOS0uMjYuMzctLjQxLjYzLS4zMi4yNi4wOS40MS4zNy4zMi42My0uODcsMi42Ny0yLjcxLDMuMDgtMy43NywzLjA4WiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTUwLjM0LDExMS45OGMtMi4yMywwLTQuMDgtLjU2LTUuNTMtMS42Ni0xLjgzLTEuNC0yLjktMy42MS0zLjE3LTYuNTgtLjA2LS42OC0uMTMtMS40LS4yMS0yLjE0LS41NS01LjQyLTEuMTItMTEuMDMuOTMtMTMuMTguNi0uNjMsMS40MS0uOTQsMi4zMS0uOS41NS4wMy45OC41Ljk1LDEuMDUtLjAzLjU1LS41My45OC0xLjA1Ljk1LS4zNC0uMDItLjU2LjA3LS43Ni4yOC0xLjQxLDEuNDktLjgyLDcuMzMtLjM5LDExLjYuMDguNzQuMTUsMS40Ni4yMSwyLjE1LjIyLDIuMzgsMS4wMiw0LjEyLDIuMzksNS4xNywxLjU0LDEuMTcsMy44OCwxLjUzLDYuNzgsMS4wMiw0LjM1LS43Niw1LjI1LTYuMTksNi4wNS0xMC45OS4wNy0uNDQuMTQtLjg3LjIyLTEuMjguNC0yLjI3LjM0LTMuMjkuMjctMy43LTIuMTkuMjQtMi43Niw0Ljg1LTIuNzYsNC45LS4wNi41NC0uNTQuOTMtMS4wOC44OS0uNTQtLjA1LS45NS0uNTItLjkxLTEuMDcuMy00LjM2LjQ1LTExLjg0LS40Ni0xMy4zOC0uMTItLjIxLS4yMi0uMzItLjI4LS4zOC0uMTguMTUtLjQ1LjU2LS42LjkyLS4yMS41MS0uOC43NS0xLjMxLjU0LS41MS0uMjEtLjc1LS43OS0uNTQtMS4zLjE0LS4zNS45My0yLjA5LDIuMzQtMi4xOS41NS0uMDQsMS4zOS4xNywyLjExLDEuNC44NSwxLjQ1LDEuMDEsNS4zOC45Nyw4LjgzLjc2LS43NywxLjc1LTEuMjYsMi45OC0xLjE2LjM1LDAsLjY3LjEzLjkzLjM5LjUyLjUsMS4wMiwxLjYuMzEsNS42Ni0uMDcuNDEtLjE0LjgzLS4yMSwxLjI3LS44Nyw1LjE4LTEuOTQsMTEuNjMtNy42OCwxMi42My0xLC4xNy0xLjkzLjI2LTIuODEuMjZaTTU5Ljk3LDkzLjc2czAsMCwwLDBjMCwwLDAsMCwwLDBaTTU5Ljk4LDkzLjc2czAsMCwwLDB0MCwwWk01OS45OCw5My43NnMwLDAsMCwwYzAsMCwwLDAsMCwwWk01OS45OCw5My43NXMwLDAsMCwwYzAsMCwwLDAsMCwwWk01OS45OSw5My43NXMwLDAsMCwwYzAsMCwwLDAsMCwwWk01OS45OSw5My43NXMwLDAsMCwwYzAsMCwwLDAsMCwwWk01OS45OSw5My43NXMwLDAsMCwwYzAsMCwwLDAsMCwwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTQ1LjU3LDk2LjMxYy0xLjQ0LTIuOTEtMi45Mi05Ljg1LS4xOS0xMi4zMi44My0uNzIsMi40LS44OCwyLjkzLjI2LS45NC0uNDMtMS41NS0uMDEtMi4wMS42Ny0uNjMsMS4xMy0uMzUsMi41My0uNDEsMy45Ni4wMiwyLjQxLjEsNC44Ni0uMzIsNy40M2gwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTQ4LjcsOTUuMTZjLS45Mi0zLjYzLTEuNC03LjM1LTEuMDQtMTEuMTEuMTItMS4wNi4zOC0yLjIxLDEuMS0zLjA4LDEuMTUtMS40NywzLjAzLTEuMiwzLjcxLjU0LDEuNDYsNC4yNS43Miw4Ljg0LS4wNywxMy4xMy0uNDctMy42My0uNS03LjI2LTEuMjMtMTAuNzgtLjE3LS42Ni0uMzMtMS40Ny0uNzMtMS44OS0uMDUsMCwuMTkuMDQuMTQuMDMtLjIxLjA4LS41Ny41LS42NS43OS0xLjE2LDMuOTUtLjgxLDguMjMtMS4yMywxMi4zN2gwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTEyMy42NSwxMTQuNmMtMS4zLjE5LTIuMjctLjk5LTIuOTgtMS44Ni0uOC0uODItMi4xOS0uOTEtMi44Ny0uMDktLjExLjE0LS4xMS4yNS0uMDkuMy40NSwxLjI5LDEuMDcsMi40NywxLjk3LDMuNjkuMDcuMDYuMDIuMTktLjA3LjE5LTEuMzYsMC0yLjQ3LS45NC0zLjI3LTEuOTctMS45NS0yLjUyLjktNC45NSwzLjQ5LTQuMDMuNjguMjQsMS4yNi43MiwxLjYzLDEuMjguNTMuOTguOTcsMi4wOSwyLjE4LDIuMjguMTIsMCwuMTQuMTguMDIuMmgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTExNi43NCwxMTIuNmMtLjkzLS40NC0yLjIzLTEuMDMtMi45My0uMTYtLjAyLjExLDAsLjE3LjAzLjI4LjczLDEuMjUsMS41MywyLjMyLDEuNzMsMy45NS4wMi4wOC0uMDYuMTYtLjE0LjE0LS45NS0uMi0xLjY1LS43MS0yLjI1LTEuMzMtMS40My0xLjU0LTEuNC01LjAxLDEuNTctNC40NS45My4yNywxLjU4LjgxLDIuMTIsMS40My4wOC4wOC0uMDQuMjEtLjEzLjE1aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMTEyLjcsMTEyLjgyYy0uNTgtLjEyLTEuODItLjQtMi4xMy4wMi4wNC40OS41My44Ni43MywxLjQ0LjE2LjUuMzQsMS4wNS4zNywxLjg3LDAsLjA4LS4wNi4xNS0uMTQuMTQtMS42OS0uMTQtMi42OS0xLjQ1LTIuNDktMy4xNi4wNC0uNDMuMi0xLC43Mi0xLjM1LDEuMjItLjU4LDIuMjEuMjEsMy4wNC44Ni4wOC4wNywwLC4yMS0uMS4xN2gwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTEyNC41OCwxMTEuMDFjMS4yMi0xLjQ4LDMuMi0yLjUsNS4xOC0yLjI5LjIzLjA0LjQ4LjE0LjY2LjMzLjg4LjgyLS4wOSwyLjU3LS4zNiwzLjAxLTIuMTcsNC43NS02LjU3LDkuMzEtMTIuMDUsOS41OC00LjIyLS4xLTguMS0yLjI5LTEwLjM1LTUuOC0uMzYtLjctLjYzLTEuNjguMDctMi4zNi43NC0uNTIsMS40NS0uMjEsMi4xMy4wOS4xMS4wNS4wNC4yMS0uMDYuMTktLjQ3LS4wNC0xLjI3LS4xMi0xLjUzLjI2LS4xMi4zMy4xMy45LjQxLDEuMTcsMi4zNiwyLjQ5LDUuOTYsNC4xNCw5LjM3LDQuNSw0Ljg4LjEyLDguOTQtMy45OSwxMS4xNS04LC4zOC0uNjMsMS40LTIsLjM5LTIuMzQtMS43My0uMy0zLjY0LjUtNC44NywxLjc3LS4wOC4xMS0uMjQtLjAyLS4xNi0uMTJoMFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xMTAuNTMsMTEyLjAyYy0xLjY2LTIuNzQtLjE2LTYuMTksMi4xOC04LjAyLDEuNDQtMS4zMSwzLjI4LTIuNjUsNC00LjQ3LDAsLjAyLS4wMi0uMDUuMDEuMTVsMS4zOS0uNTVjLjc1LDEuMSwxLjc4LDIuMTcsMi44NiwzLjA1LDEuMTYsMS4wMiwyLjY4LDEuNjUsMy41OSwyLjkzLDIsMi44NS45Myw3LjEyLTEuOTQsOC43Ny0uMS4wNS0uMi0uMDgtLjEyLS4xNiwxLjYtMi4wNSwyLjAzLTUuMzguNDQtNy4zOC0uMjYtLjMzLS42NC0uNjMtLjk4LS44OC0yLjExLTEuNDktMy44Mi0zLjMzLTUuMTYtNS41OCwwLDAsMS4zOS0uNTUsMS4zOS0uNTUuMDUuMzcuMDEuMzQtLjA0LjYtLjc1LDEuODktMi41MywzLjA4LTQuMDQsNC4zMSwwLDAtLjc4LjU4LS43OC41OC0yLjMsMS41MS0zLjg3LDQuNDItMi42NCw3LjExLjA3LjExLS4xMS4yMi0uMTcuMWgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTExNC4zLDExMS41MmMtLjYtMi4xMS0uNTQtNC40Ni42Mi02LjQxLDEuMDYtMS42OCwxLjY1LTMuNzMsMS43NC01LjY3LDAsMCwxLjYsMCwxLjYsMCwuMjMsMS45OSwxLDMuODUsMS45Nyw1LjU2Ljc3LDIuMDgsMS4xMyw0Ljc3LS40Myw2LjU2LS4wNC4wNC0uMTEuMDQtLjE1LDAsLjQtMi41Mi0uNy00Ljk2LTIuMDQtNy4wMi0uNzUtMS41OC0uODYtMy4yOC0uOTYtNC45NywwLDAsMS42LDAsMS42LDAtLjMzLDIuMjUtMS4xNSw0LjM0LTIuNTIsNi4xMy0uNi43Ni0uOTksMS43LTEuMTgsMi43MS0uMTgsMS0uMjEsMi4wNi0uMDcsMy4xLjAyLjEyLS4xNy4xNi0uMTkuMDRoMFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik01Ny43OCwxMTAuM2M0LjA4LDEwLjE5LDE0LjQsMTYuNzUsMjUuMjEsMTYuNjQsNy4wOC4zNSwxMy42Mi0zLjM2LDE3LjY3LTkuMDMsNS42NC03Ljc4LDEwLjEtMjAuMzQsNi42LTI5Ljc2LS4wOC0uMTUuMTYtLjMuMjYtLjE1LDUuOTIsOS4wMSwxLjk4LDIzLjktNC41MSwzMS43Ni03LjgzLDkuNzgtMTkuODEsMTEuNDItMzAuOTcsNi42My02Ljg2LTMuMDctMTIuMTQtOS4wOC0xNC41NC0xNS45OS0uMDQtLjIuMjEtLjI4LjI5LS4wOWgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTYwLjQsMTE2LjczYy01LjktMS4yNC0xMi42Mi0zLjI0LTE4LjMtLjU4LTIuNTYsMS4zOS0zLjIxLDQuMzYtMi44Nyw3LjA4LDEuMjUsOC45MywxMC4zMywxNS43NSwxOS4yNiwxNS4zOCw2LjM4LS4xOCwxMi4wOS0zLjQsMTcuMDEtNy4zMy02LjI1LDcuNzktMTcuMzUsMTIuNTEtMjYuOTQsOC4wNS03Ljc1LTMuNDEtMTQuNDktMTIuNS0xMS40MS0yMS4yMSw0LjE2LTguNzEsMTYuNTgtNC4zOCwyMy4yNS0xLjM5aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTQuOTQsMTM0LjFjNy43NSw1LjA1LDE3Ljk5LDYuNTgsMjYuNDQsMi42Niw0LjE4LTEuNzgsNy41NS01LDguNzktOC44OSwxLjE5LTMuNzYuMjItOS41MS0zLjk5LTEwLjk4LS4xNy0uMDMtLjE1LS4yOS4wMS0uMyw1LjYsMCw4LjA2LDcuMzMsNi44NywxMi4wNi0yLjU3LDkuOTctMTYuMzksMTMuMzgtMjUuMjksMTEuNjUtNC43OC0uOTQtOS4yOC0yLjk2LTEzLjAzLTUuOTUtLjE0LS4xMi4wMi0uMzUuMTktLjI0aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNTcuNywxMzkuN2M1LjU0LDEuOCwxMS45MiwxLjYzLDE2Ljk5LTEuMjYsMS4xMS0uNTYsMi4wOC0xLjQzLDMuMTMtMi4wOS45NC0uODIsMi4wOS0xLjQ4LDMtMi4zMywxLjYyLTEuMjMsMi45NC0yLjYsNC42NS0zLjg1LjExLS4wOS4yOS4wNC4yMy4xOC0yLjIyLDYuNjUtNy4yNCwxMC4zOS0xMy45OCwxMS43NC00Ljc3Ljg5LTkuODguMTYtMTQuMTctMi4xMi0uMTYtLjA5LS4wNC0uMzQuMTMtLjI3aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODMuMTksMTMzLjQ5YzMuNDcsMi45Miw3LjY1LDUuMSwxMi4wNCw2LjA1LDQuNTguNzQsOC41Ni4yMSwxMy4yNy0uMDIuMTQtLjAyLjI0LjE4LjEyLjI3LTIuMzMsMi4wNS01LjQ1LDMuMjMtOC41NiwzLjE5LTEuOC0uMDEtMy43OC0uNTUtNS40Ny0xLjEzLTQuNi0xLjUzLTguNjItNC40NS0xMS42My04LjE2LS4xMS0uMTQuMDktLjMzLjIyLS4yaDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODMuNTcsMTQzLjQ2Yy0uOTMsMi40Mi0xLjUyLDYuMTMsMS4yOCw3LjQ3LDAsMC0uODIsMC0uODIsMCwuNDEtLjM1Ljg1LS45NCwxLjA2LTEuNDcuODktMS44Ni43OS0zLjk4LjY3LTYuMDIsMC0uMDkuMTItLjE0LjE4LS4wNywxLjEzLDEuMjQsMS43NSwyLjg1LDEuNjksNC41Ni0uMDksMS44Ni0xLjIyLDMuNDUtMi44Myw0LjQxLS4yNC4xNS0uNTQuMTMtLjc2LS4wMy0uNzMtLjUyLTEuMzktMS4xNy0xLjc3LTEuOTktMS4wMy0yLjM1LS4xNC00LjkzLDEuMTItNi45Ni4wNy0uMS4yMi0uMDIuMTguMWgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTc0LjcsMTQ1LjQ1YzEuNC4yOCwyLjgyLS4xNCwzLjk2LS45MSwxLjA4LTEsMi4wOC0xLjk1LDMuNTgtMi4zOC4wOC0uMDMuMTYuMDMuMTYuMTIuMDMsMi44NS0zLjA0LDQuMTgtNS41LDQuMDktLjgzLS4wNy0xLjYzLS4yOC0yLjMtLjc0LS4wNS0uMDMtLjA2LS4wOS0uMDMtLjE0LjAzLS4wNC4wNy0uMDUuMTEtLjA0aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTQuNzEsMTQ1LjYzYy0yLjA3LDEuMzYtNS4yNC43Ni02LjkzLS45Ny0uNTEtLjY3LS44Ni0xLjQ1LS44Ni0yLjM4LDAtLjA3LjA1LS4xMi4xMi0uMTIuNDcuMTEuODYuMzEsMS4xOS41LDEuMDEuNDIsMS42MywxLjIyLDIuNDMsMS44OCwxLjE0Ljc3LDIuNTYsMS4xOSwzLjk2LjkxLjExLS4wNC4xOC4xMi4wOS4xOGgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTgxLjIxLDUwLjQzYzEuNTQuOTMuNjksMy4xMi43NSw0LjQ3LjA0LjcyLjIyLDEuNDIuNjgsMS44Ny44Mi44NiwyLjcxLjk5LDMuNTUuMDkuNjktLjcyLjg5LTEuOTUuNzgtMi45Ni0uMjctMS4xNC0uNDYtMi41NC40LTMuNDYtLjU5LDEuMTUtLjE0LDIuMjUuMjUsMy4zNC4yOCwxLjI3LjE3LDIuNjMtLjcyLDMuNzItMi4xMiwyLjE2LTYuMDguNTctNS43MS0yLjU5LjAzLTEuNTgsMS4yNC0zLjExLjAzLTQuNDZoMFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik04NC4yMSw1NS41NGMtLjc4LS45Mi0uOC0xLjg3LS41Mi0yLjkxLjE5LS44NC4yMi0yLjMuNjItMi45Ny4zNS45Mi40LDIsLjU4LDIuOTcuMDcuNDkuMjYuOTcuMTUsMS40Ni0uMS40OS0uMjYuOTctLjY3LDEuNDYtLjA0LjA1LS4xMS4wNS0uMTUsMGgwWiIvPgogIDxnPgogICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTEuNjEsNjZjLjg4LTQuNzYsMi43Ni01LjQ1LDcuMjgtNS43OC40Ni0uMDcuOTItLjA4LDEuMzEtLjM1LjA0LS4wMy4xLjAyLjA3LjA2LTEuMTcsMS42OS0zLjY4LDEuNC01LjQxLDEuODYtMS44NC41MS0yLjUsMi42Mi0zLjE1LDQuMjMtLjAxLjA2LS4xMS4wNC0uMS0uMDJoMFoiLz4KICAgIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTk1LjExLDY1LjAxYy0xLjc3LDAtMi42Ny0xLjYtMi42OC0xLjYybC40NC0uMjRjLjA1LjA5LDEuMjQsMi4xNSwzLjYsMS4wMiwyLjM2LTEuMTMsMS4zNS0zLjMyLDEuMzEtMy40MmwuNDUtLjIyczEuMjcsMi43NC0xLjU0LDQuMDhjLS41OC4yOC0xLjExLjM5LTEuNTcuMzlaIi8+CiAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik05MC40NSw2Mi43MWMtLjI5LTQuOTUsNS4zLTguNDgsOS43OS02LjgzLS44LjIzLTEuNjEuMzUtMi4zOC41OS0zLjM4Ljg1LTUuNzcsMy4wMi03LjQxLDYuMjNoMFoiLz4KICAgIDxjaXJjbGUgY2xhc3M9ImNscy0yIiBjeD0iOTUuMzQiIGN5PSI2Mi42MiIgcj0iMS41OCIvPgogIDwvZz4KICA8Zz4KICAgIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTc2LjkxLDY2LjAyYy0uNjYtMS42MS0xLjMxLTMuNzItMy4xNS00LjIzLS44OC0uMjMtMS44NC0uMjItMi43OC0uNDUtLjkzLS4yNi0yLjEyLS40Ni0yLjYzLTEuNDEtLjAyLS4wNC4wMy0uMDkuMDctLjA2LjM5LjI3Ljg2LjI4LDEuMzEuMzUsMS44Ny4yMSw0LjE3LjI2LDUuNjEsMS43Ljk3LDEuMTYsMS4zNywyLjY1LDEuNjcsNC4wOC4wMS4wNi0uMDguMDgtLjEuMDJoMFoiLz4KICAgIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTczLjUsNjUuMDFjLS40NywwLS45OS0uMTEtMS41Ny0uMzktMi44MS0xLjM1LTEuNTUtNC4wNi0xLjU0LTQuMDhsLjQ1LjIyYy0uMDQuMDktMS4wNSwyLjI5LDEuMzEsMy40MiwyLjM3LDEuMTQsMy41NS0uOTMsMy42LTEuMDJsLjQ0LjI0cy0uOTIsMS42Mi0yLjY4LDEuNjJaIi8+CiAgICA8Y2lyY2xlIGNsYXNzPSJjbHMtMiIgY3g9IjczLjYiIGN5PSI2Mi43MSIgcj0iMS41OCIvPgogICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzguMTcsNjIuNzFjLTEuNjQtMy4yMS00LjAyLTUuMzgtNy40MS02LjIzLS43Ny0uMjUtMS41OC0uMzYtMi4zOC0uNTksNC40OC0xLjY1LDEwLjA4LDEuODgsOS43OSw2LjgzaDBaIi8+CiAgPC9nPgogIDxnPgogICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzYuOTEsNjYuMDJjLS42Ni0xLjYxLTEuMzEtMy43Mi0zLjE1LTQuMjMtLjg4LS4yMy0xLjg0LS4yMi0yLjc4LS40NS0uOTMtLjI2LTIuMTItLjQ2LTIuNjMtMS40MS0uMDItLjA0LjAzLS4wOS4wNy0uMDYuMzkuMjcuODYuMjgsMS4zMS4zNSwxLjg3LjIxLDQuMTcuMjYsNS42MSwxLjcuOTcsMS4xNiwxLjM3LDIuNjUsMS42Nyw0LjA4LjAxLjA2LS4wOC4wOC0uMS4wMmgwWiIvPgogICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNzMuNSw2NS4wMWMtLjQ3LDAtLjk5LS4xMS0xLjU3LS4zOS0yLjgxLTEuMzUtMS41NS00LjA2LTEuNTQtNC4wOGwuNDUuMjJjLS4wNC4wOS0xLjA1LDIuMjksMS4zMSwzLjQyLDIuMzcsMS4xNCwzLjU1LS45MywzLjYtMS4wMmwuNDQuMjRzLS45MiwxLjYyLTIuNjgsMS42MloiLz4KICAgIDxjaXJjbGUgY2xhc3M9ImNscy0yIiBjeD0iNzMuNiIgY3k9IjYyLjcxIiByPSIxLjU4Ii8+CiAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik03OC4xNyw2Mi43MWMtMS42NC0zLjIxLTQuMDItNS4zOC03LjQxLTYuMjMtLjc3LS4yNS0xLjU4LS4zNi0yLjM4LS41OSw0LjQ4LTEuNjUsMTAuMDgsMS44OCw5Ljc5LDYuODNoMFoiLz4KICA8L2c+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODQuNDQsNjEuNTRjLS42MSwwLTEuMTEtLjUtMS4xMS0xLjExcy41LTEuMTEsMS4xMS0xLjExLDEuMTEuNSwxLjExLDEuMTEtLjUsMS4xMS0xLjExLDEuMTFaTTg0LjQ0LDYwLjMzYy0uMDYsMC0uMTEuMDUtLjExLjExLDAsLjEyLjIxLjEyLjIxLDAsMC0uMDYtLjA1LS4xMS0uMTEtLjExWiIvPgogIDxjaXJjbGUgY2xhc3M9ImNscy0xIiBjeD0iODQuNTEiIGN5PSIxMzkuODQiIHI9IjEuNjIiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik04NC40NCw2My40NmMtLjI4LDAtLjUtLjIzLS41LS41cy4yMy0uNS41LS41LjUuMjMuNS41LS4yMy41LS41LjVaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMTEzLjYyLDgzLjY4YzYuNjksMS43NSwxMC40NCw2LjI5LDEwLjUsMTMuMjYtLjAzLDIuMDQtLjQ0LDMuODEtLjM5LDUuODUsMCwuMS0uMTQuMTUtLjE5LjA2LTEuMTMtMS42OS0xLjE5LTMuOS0xLjQyLTUuODEtLjItMS42MS0uMy00LjA2LS43MS01LjU4LS40Ni0xLjc4LTEuNjEtMy4yOS0yLjk5LTQuNTEtMS40LTEuMjgtMy4wOS0yLjI5LTQuODctMy4wOC0uMTEtLjA0LS4wNS0uMjIuMDctLjE5aDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNTUuNjUsOTguNjVjLS44NiwxLjgxLTEuOTksMi45MS0zLjMzLDQuMjItMS4xMiwxLjM4LTEuODYsMy0yLjAxLDQuODIsMCwuMDYtLjA1LjEtLjExLjEtLjY4LTEuOC0uMTItNC4wOS43OS01Ljc5Ljg0LTEuODcsMi4zOS0zLjM5LDQuNTctMy41Mi4wOSwwLC4xNS4xLjEuMTdoMFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik04MC4zNiwzNy44MWMtMi44OCwxLjA2LTUuNTYsMS42Ni04LjM2LDIuNzEtMi43MywxLjE3LTQuOTYsMy4xNi02LjcsNS41OC0uMDYuMS0uMjMuMDEtLjE3LS4xLDEuOS00LjI1LDUuOTItNy43MywxMC41MS04Ljc1LDEuNTctLjIzLDMuMi0uMjIsNC43My4zNS4wOS4wMy4wOS4xOCwwLC4yaDBaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODguNzEsMzcuNjFjNi4yMy0yLjA5LDEyLjc1LDIuOTEsMTUuMjQsOC4zOS4wNS4xMS0uMTEuMi0uMTcuMS0xLjc0LTIuNDEtMy45Ny00LjQxLTYuNy01LjU4LTIuOC0xLjA2LTUuNDgtMS42Ni04LjM2LTIuNzEtLjA5LS4wMi0uMTEtLjE3LS4wMS0uMmgwWiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTg0LjQ1LDQxLjc2YzIuMDUtLjM2LDIuOTQtMi40NywxLjQ5LTMuODdzLTEuNDktMi41OC0xLjQ5LTIuNThjMCwwLS4wMywxLjE4LTEuNDksMi41OHMtLjU2LDMuNSwxLjQ5LDMuODdaIi8+Cjwvc3ZnPg==' },
    { id: 'buddha', label: 'Buddha', src: 'symbols/_buddha.svg' },
    { id: 'sindhi', label: 'Jhulelal', src: 'symbols/_sindhi.svg' },
    { id: 'sikh', label: 'Ik Onkar', src: 'symbols/_sikh.svg' },
    { id: 'jain', label: 'Ahimsa symbol', src: 'symbols/_jain.svg' },
    { id: 'buddhist', label: 'Dharma wheel', src: 'symbols/_buddhist.svg' },
    { id: 'parsi', label: 'Faravahar', src: 'symbols/_parsi.svg' },
    { id: 'christian', label: 'Cross', src: 'symbols/_christian.svg' },
    { id: 'none', label: 'None', src: '' },
  ];

  const INVOCATIONS = {
    hindu: {
      label: 'Hindu',
      english: 'Shri Ganeshaya Namah',
      scripts: {
        devanagari: { label: 'Devanagari (Hindi/Marathi/Sanskrit/Nepali)', text: 'श्री गणेशाय नमः', font: 'Tiro Devanagari Sanskrit' },
        bengali: { label: 'Bengali', text: 'শ্রী গণেশায় নমঃ', font: 'Noto Sans Bengali' },
        gujarati: { label: 'Gujarati', text: 'શ્રી ગણેશાય નમઃ', font: 'Noto Sans Gujarati' },
        gurmukhi: { label: 'Gurmukhi (Punjabi)', text: 'ਸ਼੍ਰੀ ਗਣੇਸ਼ਾਯ ਨਮਃ', font: 'Noto Sans Gurmukhi' },
        odia: { label: 'Odia', text: 'ଶ୍ରୀ ଗଣେଶାୟ ନମଃ', font: 'Noto Sans Oriya' },
        tamil: { label: 'Tamil', text: 'ஸ்ரீ கணேசாய நமஹ', font: 'Noto Sans Tamil' },
        telugu: { label: 'Telugu', text: 'శ్రీ గణేశాయ నమః', font: 'Noto Sans Telugu' },
        kannada: { label: 'Kannada', text: 'ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ', font: 'Noto Sans Kannada' },
        malayalam: { label: 'Malayalam', text: 'ശ്രീ ഗണേശായ നമഃ', font: 'Noto Sans Malayalam' },
      },
    },
    sikh: {
      label: 'Sikh',
      english: 'Ik Onkar, Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh',
      scripts: {
        gurmukhi: { label: 'Gurmukhi', text: 'ੴ ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖ਼ਾਲਸਾ, ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਹਿ', font: 'Noto Sans Gurmukhi' },
      },
    },
    sindhi: {
      label: 'Sindhi',
      english: 'Jay Jhulelal',
      scripts: {
        devanagari: { label: 'Devanagari', text: 'जय झूलेलाल', font: 'Tiro Devanagari Sanskrit' },
        sindhi: { label: 'Sindhi', text: 'جھولےلال جي', font: 'Noto Naskh Arabic', rtl: true },
      },
    },
    jain: {
      label: 'Jain',
      english: 'Namo Arihantanam',
      scripts: {
        devanagari: { label: 'Devanagari', text: 'णमो अरिहंताणं', font: 'Tiro Devanagari Sanskrit' },
      },
    },
    buddhist: {
      label: 'Buddhist',
      english: 'Buddham Sharanam Gachhami',
      scripts: {
        devanagari: { label: 'Devanagari', text: 'बुद्धं शरणं गच्छामि', font: 'Tiro Devanagari Sanskrit' },
      },
    },
    christian: {
      label: 'Christian',
      english: 'In the name of the Father, the Son, and the Holy Spirit',
      scripts: {},
    },
    muslim: {
      label: 'Muslim',
      english: 'Bismillah ir-Rahman ir-Raheem',
      scripts: {
        arabic: { label: 'Arabic', text: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', font: 'Noto Naskh Arabic', rtl: true },
      },
    },
    parsi: {
      label: 'Parsi',
      english: 'Humata, Hukhta, Hvarshta',
      scripts: {},
    },
  };

  function symbolById(id) {
    for (let i = 0; i < SYMBOLS.length; i++) if (SYMBOLS[i].id === id) return SYMBOLS[i];
    return SYMBOLS[SYMBOLS.length - 1]; // 'none' - never the first artwork
  }

  /**
   * The one line the opening card shows, resolved from { religion, script }.
   * 'custom' is the host's own words; 'blank' is no line at all. A saved
   * religion or script that no longer exists falls back to the tradition's
   * first script rather than breaking the card.
   */
  function invocationLines(inv) {
    const sel = inv && inv.script;

    if (sel === 'custom') {
      return {
        religion: (inv && inv.religion) || 'hindu', script: 'custom',
        text: (inv && inv.custom) || '', font: '', rtl: false, isEnglish: false, isCustom: true,
      };
    }
    if (sel === 'blank') {
      return {
        religion: (inv && inv.religion) || 'hindu', script: 'blank',
        text: '', font: '', rtl: false, isEnglish: false, isBlank: true,
      };
    }

    const religion = INVOCATIONS[(inv && inv.religion)] ? inv.religion : 'hindu';
    const rel = INVOCATIONS[religion];
    const scriptKeys = Object.keys(rel.scripts);

    let chosen;
    if (sel === 'english') chosen = 'english';
    else if (sel && rel.scripts[sel]) chosen = sel;
    else chosen = scriptKeys.length ? scriptKeys[0] : 'english';

    if (chosen === 'english') {
      return { religion: religion, script: 'english', text: rel.english || '', font: '', rtl: false, isEnglish: true };
    }
    const scr = rel.scripts[chosen];
    return { religion: religion, script: chosen, text: scr.text, font: scr.font, rtl: !!scr.rtl, isEnglish: false };
  }

  // ---- Default wedding date ---------------------------------------------
  // 15 days out from whenever the invitation is created, as papercut: a fixed
  // date would eventually be in the past, and the date reveal and the ceremony
  // schedule would both open looking stale.
  function isoDaysFromNow(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  // Pure calendar-component arithmetic (Date.UTC/getUTC*, no timezone
  // conversion): `new Date(iso)` reads a bare yyyy-mm-dd as UTC and lands a
  // day early anywhere west of Greenwich.
  function addDaysISO(iso, days) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return iso;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    d.setUTCDate(d.getUTCDate() + days);
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }

  // The wedding date IS the Vivaah date - every other rite is scheduled
  // relative to it, in the order the rites actually run (the same offsets the
  // editor re-applies when the host moves the date).
  const VIVAAH_ISO = isoDaysFromNow(15);

  /**
   * The frames a gallery starts with. How many of them are taken depends on who
   * is looking, and the two readers want opposite things.
   *
   * A HOST opening the editor gets the first three - one portrait, one
   * landscape, one words card. Eight frames read as a fixed layout to be filled
   * in; three read as "these are the kinds, add what you want", which is what
   * the Add tile on the rail is for. The order below is why the cut is a plain
   * slice: the first three are already one of each.
   *
   * A SHOPPER previewing the template gets the lot. They are not filling
   * anything in - they are deciding whether they like it - and a full rope
   * shows the gallery doing what it was designed to do. Nobody edits this set,
   * so the generosity costs the host nothing: the moment they start editing,
   * their own three are what load.
   */
  const GALLERY_STARTERS = [
    { type: 'portrait', image: '', placeholder: true, caption: '#howitstarted', hang: 118 },
    { type: 'landscape', image: '', placeholder: true, caption: '#adventures', hang: 150 },
    { type: 'story', text: 'Some stories begin with grand gestures. Ours started with a simple conversation.', hang: 86 },
    { type: 'portrait', image: '', placeholder: true, caption: '#thelittlethings', hang: 132 },
    { type: 'landscape', image: '', placeholder: true, caption: '#everyday', hang: 100 },
    { type: 'story', text: "Friendship grew into something more, and we realized life's best moments were the ones we shared together.", hang: 120 },
    { type: 'portrait', image: '', placeholder: true, caption: '#foreverbegins', hang: 150 },
    { type: 'landscape', image: '', placeholder: true, caption: '#usforever', hang: 92 },
  ];

  const DEFAULTS = {
    version: 1,
    finalized: false,

    invocation: { symbol: 'ganesha', religion: 'hindu', script: 'devanagari', custom: '' },

    brideName: 'Ankita',
    groomName: 'Kaushik',
    // Derived (see syncDerived) - kept flat for the platform's own EventData.
    title: 'Ankita & Kaushik',
    hostNames: ['Ankita', 'Kaushik'],

    // The gate's card, under the invocation.
    introNote: 'we cordially invite you to grace the auspicious occasion of the marriage of…',

    // The date the three plaques roll to (date-reveal.js).
    eventISO: VIVAAH_ISO,
    revealButton: 'Reveal the Date',
    revealAfter: 'Save the Date',

    // The two family scrolls. The content stays put while a card is switched
    // off, so removing one is reversible.
    groomFamily: {
      enabled: true,
      name: 'Chi. Kaushik Sharma',
      relLabel: 'Son of',
      parentA: 'Shri Ramesh Chandra Sharma',
      parentB: 'Smt. Sunita Sharma',
      parentJoin: '&',
      grandLabel: 'Grandson of',
      grandA: 'Late Shri Pandit Brij Mohan Sharma',
      grandB: 'Late Smt. Kamla Devi Sharma',
      grandJoin: '&',
    },
    brideFamily: {
      enabled: true,
      name: 'Kum. Ankita Verma',
      relLabel: 'Daughter of',
      parentA: 'Shri Rajesh Kumar Verma',
      parentB: 'Smt. Meera Verma',
      parentJoin: '&',
      grandLabel: 'Granddaughter of',
      grandA: 'Late Shri Hari Prasad Verma',
      grandB: 'Late Smt. Shanti Devi Verma',
      grandJoin: '&',
    },

    // The hanging gallery. `type` picks the frame - a portrait or landscape
    // picture, or a text card - and `hang` is its cord length in px, which
    // gallery.js also reads for the swing. An empty picture frame shows its
    // "Your photo here" placeholder to the host and is dropped for guests.
    //
    // `placeholder` marks a frame as the template's own sample, as
    // rose-invitation marks its demo polaroids: it keeps its place in the
    // template's demo, empty, so the gallery is shown as it is meant to hang
    // - portrait and landscape pictures between the two story cards - rather
    // than as the two cards alone. It means nothing once the invitation
    // belongs to a host (see galleryFilled in render.js), so their guests
    // still only ever see the frames that have a picture in them.
    gallery: {
      enabled: true,
      // GALLERY_STARTERS, cut to suit who is looking - see the note above it.
      items: GALLERY_STARTERS.slice(0, mode === 'edit' ? 3 : GALLERY_STARTERS.length),
    },

    // The six rites, each on its own arched card. `art` is a path under this
    // template folder; the dates are absolute (the editor re-spaces them when
    // the wedding date moves).
    ceremonies: [
      { name: 'Ring Ceremony', art: 'media/ring_ceremony.webp', date: addDaysISO(VIVAAH_ISO, -2), time: '19:00', venue: 'Sharma Residence, Jaipur', mapUrl: '', enabled: true },
      { name: 'Mehendi', art: 'media/mehendi.webp', date: addDaysISO(VIVAAH_ISO, -1), time: '11:00', venue: 'Sharma Residence, Jaipur', mapUrl: '', enabled: true },
      { name: 'Haldi', art: 'media/haldi.webp', date: addDaysISO(VIVAAH_ISO, -1), time: '16:00', venue: 'Sharma Residence, Jaipur', mapUrl: '', enabled: true },
      { name: 'Sangeet', art: 'media/sangeet.webp', date: addDaysISO(VIVAAH_ISO, -1), time: '19:30', venue: 'Sharma Residence, Jaipur', mapUrl: '', enabled: true },
      { name: 'Vivaah', art: 'media/vivaah.webp', date: VIVAAH_ISO, time: '20:00', venue: 'Sharma Residence, Jaipur', mapUrl: '', enabled: true },
      { name: 'Reception', art: 'media/reception.webp', date: addDaysISO(VIVAAH_ISO, 1), time: '20:00', venue: 'Sharma Residence, Jaipur', mapUrl: '', enabled: true },
    ],

    compliments: {
      enabled: true,
      lead: 'With Best Compliments From:',
      lines: [
        'Shri Suresh Sharma & Family (Chacha-Chachi)',
        'Shri Manoj Sharma & Family (Tau-Tai)',
        'Smt. Asha Gupta & Family (Bua)',
        'Shri Rajendra Mehta & Family (Mama-Mami)',
      ],
    },

    note: {
      enabled: true,
      lead: 'A Note From Us',
      text: 'We can’t wait to celebrate this special day with you. Thank you for being part of our journey.',
    },

    // The board on the easel that closes the invitation. The guest's name
    // above it is not config - it comes from ?to= per invite.
    farewell: { line: 'Your Presence Means the World to Us' },

    // The media row at the foot: Instagram, ceremony locations, add-to-
    // calendar (social.js). Only Instagram is stored, because it is the only
    // one with anything to store - the other two are derived from the
    // ceremonies above. `instagram: false` takes the icon off the row; an
    // empty instagramUrl still shows it and opens Instagram itself.
    social: { instagram: true, instagramUrl: '' },

    // Background music - the shared platform control (_platform/music.js)
    // reads and writes this.
    music: { enabled: true, src: '', volume: 0.5 },
  };

  // Arrays are replaced wholesale rather than merged index by index, so an
  // invitation that has saved its own gallery or ceremonies keeps exactly what
  // it saved and never inherits a later default.
  function deepMerge(base, over) {
    if (Array.isArray(base) || Array.isArray(over)) return over !== undefined ? over : base;
    if (typeof base !== 'object' || base === null) return over !== undefined ? over : base;
    if (typeof over !== 'object' || over === null) return base;
    const out = {};
    Object.keys(base).forEach((k) => { out[k] = deepMerge(base[k], over[k]); });
    Object.keys(over).forEach((k) => { if (!(k in base)) out[k] = over[k]; });
    return out;
  }

  // Trial editing persists to the SERVER (a trial_drafts row keyed by the
  // shopper's browser), injected synchronously as window.__balconyTrial by
  // /try/royale/draft.js. Non-trial standalone editing uses localStorage
  // (dev/preview only; a purchased host saves over the platform bridge, which
  // platform-adapter.js installs in place of save() below).
  function load() {
    if (trial) {
      const t = window.__balconyTrial;
      return deepMerge(DEFAULTS, (t && t.draft) || {});
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved) return deepMerge(DEFAULTS, saved);
    } catch (_) { /* unreadable storage - fall through to the defaults */ }
    return deepMerge(DEFAULTS, {});
  }

  // The flat fields the platform reads (see RoyaleRuntime) are derived from
  // the couple's names on every save, so they can never drift from them.
  function syncDerived() {
    const cfg = window.Royale.config;
    const bride = (cfg.brideName || '').trim();
    const groom = (cfg.groomName || '').trim();
    cfg.title = [bride, groom].filter(Boolean).join(' & ');
    cfg.hostNames = [bride, groom].filter(Boolean);
  }

  function save() {
    syncDerived();
    if (trial) {
      const t = window.__balconyTrial;
      if (!t || !t.saveUrl) return Promise.resolve(false);
      // `config`, and an Accept of JSON: the endpoint validates on that field
      // name, and without the header a validation failure comes back as a
      // redirect rather than a 422 - a silent no-save.
      return fetch(t.saveUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': t.csrf || '',
        },
        body: JSON.stringify({ config: window.Royale.config }),
        credentials: 'same-origin',
      }).then((r) => r.ok).catch(() => false);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.Royale.config));
      return true;
    } catch (_) {
      return false;
    }
  }

  function reset() {
    if (trial) {
      const t = window.__balconyTrial;
      if (t && t.saveUrl) {
        fetch(t.saveUrl, {
          method: 'DELETE',
          headers: { 'X-CSRF-TOKEN': t.csrf || '' },
          credentials: 'same-origin',
        }).catch(() => {});
      }
      return;
    }
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
  }

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
  ));

  const nl2br = (s) => esc(s).replace(/\n/g, '<br />');

  function guestName() {
    return (params.get('to') || '').trim().slice(0, 80);
  }

  // '2026-02-08' -> 'Sun, 8 Feb 2026' / '19:30' -> '7:30 PM', for the ceremony
  // cards and anything else that prints one of them.
  function fmtDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function fmtTime(hhmm) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || ''));
    if (!m) return '';
    return new Date(2000, 0, 1, +m[1], +m[2])
      .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  /** An explicit maps link if the host set one, else a search for the venue. */
  function mapLink(c) {
    const own = ((c && c.mapUrl) || '').trim();
    if (own) return own;
    const venue = ((c && c.venue) || '').trim();
    return venue ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(venue) : '';
  }

  // ---- Ceremonies the couple adds themselves -------------------------------
  // Beyond the six rites the template ships with, a host may add up to this
  // many of their own (custom: true), each with a photo they upload in place
  // of the template's artwork. Keep in step with CUSTOM_CEREMONY_MAX in
  // EventEditorController, which refuses a save carrying more.
  //
  // An added ceremony carries a permanent `id`, which is its RSVP key (see
  // RoyaleRuntime::rsvpEvents). The six built-in ones keep the array position
  // they have always been keyed by, so nothing already replied to moves.
  const CUSTOM_CEREMONY_MAX = 5;

  // How far an added ceremony's photo may be zoomed out: below 1 it no
  // longer covers its area, so a cut-out picture can be shown whole. (Zooming
  // in stops at 3, as a gallery picture's does.)
  const CEREMONY_ZOOM_MIN = 0.3;

  /**
   * Does a guest see this ceremony? A built-in one unless the host switched it
   * off. An added one also needs its name and its photo: it has no artwork of
   * its own to fall back on, so until both are in it stays on the host's side.
   * The cards, the locations and calendar popups and the RSVP list all ask
   * this same question (the last in RoyaleRuntime, in PHP).
   */
  function ceremonyLive(c) {
    if (!c || c.enabled === false) return false;
    if (!c.custom) return true;
    return !!((c.art || '').trim() && (c.name || '').trim());
  }

  /**
   * The ceremonies in the order they happen - by date, then time - which is
   * how they are drawn. A copy: the stored array keeps its own order, since
   * that order is what the built-in ceremonies' RSVP keys are. No date sorts
   * last, no time first on its day; equal ones keep their stored order.
   */
  function ceremoniesByDate(list) {
    const when = (c) => (/^\d{4}-\d{2}-\d{2}$/.test(c.date || '') ? c.date : '9999-99-99') + ' ' + (c.time || '');
    return (Array.isArray(list) ? list : []).slice().sort((a, b) => when(a).localeCompare(when(b)));
  }

  window.Royale = {
    mode,
    trial,
    TRIAL_EDITABLE,
    /** Can this config path be edited in the current mode? */
    canEdit: function (path) {
      if (mode !== 'edit') return false;
      return trial ? TRIAL_EDITABLE.indexOf(path) !== -1 : true;
    },
    config: load(),
    DEFAULTS,
    SYMBOLS,
    INVOCATIONS,
    symbolById,
    invocationLines,
    STORAGE_KEY,
    addDaysISO,
    save,
    reset,
    syncDerived,
    esc,
    nl2br,
    guestName,
    fmtDate,
    fmtTime,
    mapLink,
    CUSTOM_CEREMONY_MAX,
    CEREMONY_ZOOM_MIN,
    ceremonyLive,
    ceremoniesByDate,
  };

  if (mode === 'edit') document.body.classList.add('is-editing');
  if (mode === 'preview') document.body.classList.add('is-previewing');
  // no trial
})();
