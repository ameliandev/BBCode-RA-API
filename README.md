# BBCode-RA-API

A phpBB extension that provides a BBCode to display [RetroAchievements](https://retroachievements.org/) user progress and achievements in your forum.

## Features

- 🎮 Display RetroAchievements user progress for any game
- 🔗 Easy-to-use BBCode syntax
- 📱 Fully responsive Flexbox layout (3 columns on desktop, 1 on mobile)
- 🎨 Clean and modern UI with auto-fetched game data
- ⚡ Lightweight vanilla JavaScript (no dependencies)
- 🔄 Real-time API integration with RetroAchievements

## Requirements

- phpBB 3.2.0 or higher
- PHP 7.1 or higher
- Active internet connection (for API calls to retroachievements.org)

## Installation

1. Download the extension or clone the repository
2. Extract the files to your phpBB ext/ directory: ext/amelgon/raapi/
3. Go to your phpBB Administration Control Panel
4. Navigate to: System → Manage extensions
5. Find "RetroAchievements BBCode" and click Enable

## Configuration

### API Key Setup

The extension comes with a default API key embedded in the code. If you need to use your own API key:

1. Open /amelgon/raapi/styles/all/template/raapi.js
2. Locate the configuration section at the top:

```javascript
const RAAPI_URL = "https://retroachievements.org/";
const RAAPI_USERPROGRESS_ENDPOINT = "API_GetGameInfoAndUserProgress.php";
const RAAPI_APIKEY = "YOUR_API_KEY_HERE";
```

3. Replace YOUR_API_KEY_HERE with your RetroAchievements API key
4. Save the file

### To get your own API key:

1. Visit https://retroachievements.org/
2. Create an account or log in
3. Go to your Settings → API Key
4. Copy your API key and use it in the configuration above

## Usage

### BBCode Syntax

```bbcode
[raapi id={IDENTIFIER} users={SIMPLETEXT}]{TEXT}[/raapi]
```

### PARAMETERS

- IDENTIFIER = GAMEID
- USERS = USER1 USER2 USER3 ... (always with white space between)
- {TEXT} = Optional display text or game title

### Example

```bbcode
[raapi id=14402 users=username1 username2]Super Mario Bros[/raapi]
```

This will:

1. Fetch game information from game ID 14402
2. Retrieve achievements for username1 and username2
3. Display them in a responsive Flexbox layout

### HTML Replacement

The BBCode is converted to the following HTML structure:

```html
<div
  id="raapi-{IDENTIFIER}"
  class="ra-api-content"
  data-id="{IDENTIFIER}"
  data-users="{SIMPLETEXT}"
></div>
```

## Styling

The extension includes built-in responsive CSS with Flexbox layout:

- Desktop: 3 columns per row with minimal gap
- Mobile (≤600px): 1 column, full width
- Cards feature hover effects and clean borders
- Username links are styled with blue color and underline on hover

To customize the styles, edit the css variable in raapi.js.

### CSS Classes

- .raapi-container - Main flex container for all user cards
- .raapi-column - Individual user card (33.333% width on desktop)
- .raapi-header - Card header with username
- .raapi-body - Card body with achievement list
- .raapi-user - Username link styling

## Project Structure

```
BBCode-RA-API/
├── README.md
├── amelgon/
│   └── raapi/
│       ├── composer.json
│       ├── ext.php
│       ├── README.md
│       ├── event/
│       └── styles/
│           └── all/
│               └── template/
│                   └── raapi.js
└── .git/
```

## Development

### Project Information

- Name: amelgon/raapi
- Type: phpBB Extension
- Version: 1.0.0
- License: GPL-2.0
- Author: Adrián Melián (adrianmgdev@gmail.com)

### Technologies Used

- JavaScript (Vanilla, ES6)
- Flexbox CSS
- RetroAchievements API
- phpBB Framework

### API Endpoints

- Base URL: https://retroachievements.org/
- Endpoint: API_GetGameInfoAndUserProgress.php
- Query Parameters:
  - g = Game ID
  - u = Username
  - y = API Key

## Troubleshooting

### No achievements display

1. Verify the game ID is correct
2. Check that usernames exist on RetroAchievements
3. Ensure the user has played or earned achievements for that game
4. Check browser console for API errors (F12 → Console)

### API Key errors

- Confirm your API key is valid and correctly entered
- Check that your API key has permission for the GetGameInfoAndUserProgress endpoint
- Verify you're using the correct endpoint URL

### Styling issues

- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check for CSS conflicts with your forum theme
- Verify JavaScript is enabled in your browser

## License

This extension is released under the GPL-2.0 license.

## Support

For issues, suggestions, or contributions:

1. Check existing issues on the repository
2. Create a new issue with detailed description
3. Submit pull requests for improvements

## Credits

- Built for phpBB 3.x
- Uses RetroAchievements API
- Created by Adrián Melián
