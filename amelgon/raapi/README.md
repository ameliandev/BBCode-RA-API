### BBCode Usage:

```bbcode
[raapi id={IDENTIFIER} users={SIMPLETEXT}]{TEXT}[/raapi]
```

### PARAMETERS

- IDENTIFIER = GAMEID
- USERS = USER1 USER2 USER3 ... (always whit white space between)

### HTML replacement

```html
<div
  id="raapi-{IDENTIFIER}"
  class="ra-api-content"
  data-id="{IDENTIFIER}"
  data-users="{SIMPLETEXT}"
></div>
```
