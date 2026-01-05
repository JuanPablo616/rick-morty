🔧 Issues Identified and Fixes Applied

The first issue was found in the home folder structure. A misplaced parenthesis prevented the code from executing correctly; this was fixed by removing the parenthesis.

Some required dependencies were missing, which caused runtime errors (e.g. styled-components). These dependencies were installed and properly configured.

TypeError: characters.map is not a function
The characters variable was not an array. When fetching data from the API, setCharacters was receiving an object instead of an array. The actual list of characters is located in data.results, so updating the state with data.results fixed the issue and allowed the code to compile correctly.

In the components folder, a duplicated components directory was detected. This was resolved by merging it into the main components folder.

A new types folder was created to handle character typings.
Inside this folder, each component was properly typed to enable reuse and improve type safety across the application.

The baseUrl configuration was deprecated and was corrected using "./src/*".

The API fetch logic was centralized in api.ts, and both the page and dashboard components were updated to consume the API correctly.

A styles folder was added, including the necessary files to improve the visual interface of the application.

A correct authentication flow between login and register was implemented. The flow is fully functional using localStorage for session persistence.

Several improvements were applied to the visual interface to enhance the overall user experience.