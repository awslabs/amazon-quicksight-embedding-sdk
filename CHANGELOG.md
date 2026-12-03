**2.13.0**
* Add `accessibilityOptions.enableReflow` content option for dashboard embedding.
* Update the `uuid` dependency to patch CVE-2026-41907.
* Fix embedding failures in Salesforce Lightning Web Security (LWS) environments.

**2.12.1**
* Add localization support for Quick Chat embedded with `locale`
* Add options to toggle on reasoning mode selector on Quick Chat with `showReasoningModeSelection`
* Add option to set default reasoning mode with `defaultReasoningMode`

**2.12.0**
* Add `dashboardCustomizationSummary` toolbar option for dashboard embedding.
* Support 1-click embed URL pattern.

**2.11.3**
* Adding customization options for Quick Chat embedded experience including prompt area, chat history, initial prompt, and private mode.

**2.11.2**
* Support new SDK event `PARAMETERS_LOADED`.
* Onboard new sheet option `fitSheetToWidth` for dashboard embedding.
* Onboard new content option `scaleToContainer` for visual embedding.

**2.11.1**
* Adding Quick Chat embedding clipboard permission options
* Adding customization options for Quick Chat embedding experience including agent selection, prompt configuration, and UI elements control.

**2.11.0**
* Adding Quick Chat embedding support with new embedQuickChat function
* Adding support for fixedAgentArn content option to pre-select an agent when the chat starts
* Adding support for onMessage event listener in Quick Chat content options
* Updating CONTENT_LOADED event to notify when the visuals of the quick chat are fully loaded
* Updating comprehensive test suite for Quick Chat experience

**2.10.2**
* Documentation update:
  * Removing reference to deprecated developer website.
  * Updating GenBI url generation instructions.

**2.10.1**
* Updating documentation for GenBI and Schedules/Snapshots/Threshold Alerts
* Adding support for build story through SDK
* Dependency and copyright year updates

**2.10.0**
* Support GenBI/Amazon Q features in console and dashboard embedding.
* Support embedded schedules, recent snapshots, and threshold alerts.

**2.9.0**
* Add new content options of Generative Q&A embedding
* Minor bug fix

**2.8.0**
* Add `createSharedView` action to console and dashboard experiences
* Add PAGE_NAVIGATION event to notify SDK of route changes

**2.7.0**
* Add Generative Q&A embedding support with new `embedGenerativeQnA` function
* Minor bug fixes

**2.6.0**
* Support preloading themes on load
* Support setting theme override on load
* Minor bug fixes

**2.5.0**
* Support setting, adding, removing filters on runtime
* Support setting and overriding theme on runtime
* Minor bug fixes

**2.4.0**
* Refactor to improve typing
* Minor bug fixes
* Update build to use rollup

### Breaking changes

* type imports changed from `amazon-quicksight-embedding-sdk/dist/types` to `amazon-quicksight-embedding-sdk`.
* changed the name on several types to avoid conflicts
  * `DashboardFrame` to `DashboardExperience`
  * `VisualFrame` to `VisualExperience`
  * `ConsoleFrame` to `ConsoleExperience`
  * `QSearchFrame` to `QSearchExperience`
  * `SimpleChangeEvent` to `EmbeddingEvents`
  * `SimpleMessageEvent` to `EmbeddingEvents`

**2.3.1**
* Minor bug fixes

**2.3.0**
* Support setting, adding, removing visual actions on runtime
* Minor bug fixes

**2.2.2**
* Minor update and bug fixes
  * Add a survey link to README

**2.2.1**
* Minor bug fixes
  * Fix issue with setting parameters in visual embedding
  * Remove extra space below the spinner

**2.2.0**
* Support bookmarks
  * Set the visibility of the bookmarks icon in the embedded dashboard
  * Add action to toggle bookmarks pane in the embedded dashboard

**2.1.0**
* Support fullscreen mode in Q search bar embedding
* Minor bug fixes

**2.0.3**
* Minor bug fixes

**2.0.2**
* Minor bug fixes
  * An issue with iframe affecting layout is fixed
  * An issue with spinner creation being restricted by content security policy is fixed
  * onChange handler now returns reference to the embedding iframe
  * Improvements on the README.md and OPTIONS_DIFFERENCES_V1_TO_V2.md

**2.0.1**
* Minor bug fixes

**2.0.0**
* Add new functionality
  * Add `undo`, `redo`, and `reset` actions
  * Add optional loading spinner
  * Support unselect operation in setParameters action
* Modernize the library
  * Use TypeScript
  * Use promises for actions
  * Improve error, warning and info messages
* Change options and response models
  * Split options into `frameOptions` and `contentOptions` and define experience specific `contentOptions`
  * Use `onMessage` message handler for all messages received from the embedded experience.
  * Unify the data model for `parameters` option, `setParameters` and `getParameters` actions and `PARAMETERS_CHANGED` message payload
  * Return status response for all actions
* Upgrade dependency packages

**1.20.1**
* Minor fixes

**1.20.0**
* Add visual embedding support with new `embedVisual` function

**1.19.1**
* Upgrade dependency packages

**1.19.0**
* Add `closeQPopover` function to close the Q popover
* Add `setQBarQuestion` function to send and query a question in Q search bar
* Upgrade dependency packages

**1.18.1**
* Minor bug fixes
 * Allow special character usage in setParameter

**1.18.0** 
* Initial release of Q search bar embedding support
  * Added new set of options for QSearchBar

**1.17.2**
* Upgrading dependency packages

**1.17.1** 
* Minor bug fixes
  * Eliminate usage of eval in non-minified js file
  * Change version numbering to match semantic versioning convention

**1.0.17**
* Upgrading dependency packages
* Minor bug fixes
  * Add dashboardId into EmbeddingOptions type
  * Return after setting timer when contentWindow is not ready

**1.0.16**
* Adding undoRedoDisabled and resetDisabled flags to JS SDK

**1.0.15**
* Adding more locales list supported by QuickSight to README
* Github security fix for y18n package
* Moving changelog to separate file
* Adding embedding experience feedback link to README
* Passing initial sheetId, to load in embedded dashboard
* Option to resize iframe based on sheet size
* Error callbacks for URL expiry, Dashboard not found, Dashboard access restricted cases
* Passing info on which parameter changed, for parametersChangeCallback

**1.0.13**
* `initiatePrint` function for printing a dashboard from parent website, without need for navbar print icon.
* Bugfix: when `printEnabled` is false, will not show print icon in dashboard navbar.
* Updated ini from 1.3.5 to 1.3.8 for a security fix.

**1.0.12**
* `navigateToDashboard` function for switching to another authorized dashboard without submitting a new URL
* `navigateToSheet` function for switching to another sheet on an already embedded dashboard
* `parametersChangeCallback` option to receive a callback when changing parameters in dashboard
* `selectedSheetChangeCallback` option to receive a callback when sheet is successfully changed on the embedded dashboard
* `getSheets` function to get list of sheets on currently rendered dashboard in ad-hoc manner
* `getActiveParameterValues` function to get currently applied parameters in ad-hoc manner
* `printEnabled` option to add a Print button for embedded dashboard
* `sheetTabsDisabled` option to disable tabs display on a multi-sheet embedded dashboard

**1.0.11**
* Fixed dashboard embedding issue in IE11
* Updated elliptic to 6.5.3 to resolve security issues
* Fixed serialize-javascript vulnerability

**1.0.9**
* Added support for session embedding
* Added option for default visual type for session embedding
* Updated Babel to the latest version

**1.0.7**
* Added option to enable footer padding.

**1.0.6**
* Supported setting locale.

**1.0.5**
* Fixed compatibility with IE 11 when updating parameter values.
* Improved README.

**1.0.4**
* Added SHOW_MODAL_EVENT to notify modal is shown in Dashboard.

**1.0.3:**
* Added "AutoFit" as a new height option.

**1.0.2:**
* Added support for multi-value parameters.

**1.0.1:**
* Initial release.