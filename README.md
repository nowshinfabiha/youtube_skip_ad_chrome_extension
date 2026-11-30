# YouTube Auto-Skip Ads Chrome Extension

## 1. Project Overview

**YouTube Auto-Skip Ads** is a lightweight Google Chrome extension designed to automatically skip YouTube advertisements whenever the **Skip Ad** button becomes available.

Currently, users need to manually click the Skip Ad button during video playback. This extension aims to automate that action, providing a smoother and more convenient viewing experience without requiring continuous user interaction.

The extension will operate directly within the YouTube website and will not require a separate backend server or database for its core functionality.

## 2. Project Objectives

The primary objectives of the project are to:

- Automatically detect the appearance of YouTube's Skip Ad button.
- Click the button as soon as it becomes visible and clickable.
- Reduce the need for manual interaction during video playback.
- Provide a lightweight, responsive, and easy-to-use browser extension.
- Minimize resource consumption and avoid unnecessary background processing.
- Create a foundation for future features and improvements.

## 3. Core Features

### 3.1. Automatic Skip Button Detection

The extension will continuously monitor relevant changes in the YouTube webpage to detect when a Skip Ad button appears.

It will use DOM observation techniques to identify dynamically rendered elements without requiring the user to refresh the page.

### 3.2. Automatic Ad Skipping

When a supported Skip Ad button is visible and enabled, the extension will automatically trigger a click on that button.

The extension will not attempt to bypass an advertisement's countdown or force-skip advertisements that do not provide a skip option.

### 3.3. Dynamic Page Monitoring

YouTube frequently updates its interface dynamically, including when users navigate between videos without reloading the entire webpage.

The extension will use JavaScript's `MutationObserver` API to monitor relevant DOM changes and respond when the skip button becomes available.

A lightweight fallback check may also be used to improve reliability.

### 3.4. Duplicate Click Prevention

The extension will avoid repeatedly clicking the same Skip Ad button. It will detect when a button has already been processed and reset its tracking state when appropriate.

### 3.5. Lightweight Implementation

The initial version will operate entirely within the browser using HTML, CSS, JavaScript, and the Chrome Extensions API.

No external API, backend service, or database will be required for the core functionality.

## 4. Technology Stack

The following technologies will be used to implement the extension:

- **HTML:** For the extension's popup interface.
- **CSS:** For styling and responsive UI design.
- **JavaScript:** For detecting and clicking skip buttons.
- **Chrome Extensions Manifest V3:** For extension configuration and browser integration.
- **DOM API:** For identifying and interacting with webpage elements.
- **MutationObserver API:** For detecting dynamic changes in the YouTube webpage.
- **Chrome Storage API (optional):** For storing user preferences and extension settings.

## 5. System Architecture

The extension will consist of the following components:

### 5.1. Manifest Configuration

The `manifest.json` file will define the extension's name, version, description, permissions, and content script configuration.

The extension will be configured to run only on YouTube webpages.

### 5.2. Content Script

The content script will implement the core functionality, including:

- Monitoring the YouTube webpage.
- Detecting supported Skip Ad buttons.
- Checking button visibility and enabled status.
- Triggering automatic clicks.
- Preventing repeated clicks on the same button.
- Logging relevant events during development and testing.

### 5.3. Popup Interface (Future Enhancement)

A popup interface may be introduced to provide users with additional controls, including:

- Enable or disable automatic skipping.
- View the current extension status.
- Display the number of successfully processed skip buttons.
- Access basic settings and usage information.

The popup interface will be optional in the initial implementation.

## 6. Project Structure

The initial project will use the following folder structure:

```text
youtube-auto-skip/
├── manifest.json
├── content.js
├── popup.html       (optional)
├── popup.css        (optional)
└── popup.js         (optional)
```

The first two files will be sufficient for the initial automatic-skipping functionality. The remaining files can be added when the popup interface is implemented.

## 7. Functional Workflow

The extension will follow this workflow:

1. The user installs and enables the extension in Google Chrome.
2. The user opens YouTube and starts watching a video.
3. An advertisement appears during playback.
4. The content script monitors the webpage for a supported Skip Ad button.
5. The extension checks whether the button is visible and enabled.
6. Once the button becomes available, the extension automatically clicks it.
7. The extension prevents duplicate clicks and continues monitoring for subsequent advertisements.

If an advertisement does not provide a Skip Ad button, the extension will take no action.

## 8. Installation and Deployment

During development, the extension will be installed locally using Chrome's Developer Mode.

The installation process will involve:

1. Creating the project files in a dedicated folder.
2. Opening `chrome://extensions` in Google Chrome.
3. Enabling Developer Mode.
4. Selecting **Load unpacked**.
5. Choosing the extension's project folder.
6. Testing the extension on YouTube webpages.

After testing and refinement, the extension may be packaged and submitted to the Chrome Web Store, subject to the store's applicable policies and review process.

## 9. Testing and Validation

The extension will be tested against the following scenarios:

- A Skip Ad button appears after an advertisement starts.
- The skip button becomes available after a countdown.
- Multiple advertisements appear during a video session.
- The user navigates between videos without reloading the webpage.
- A skip button is absent or disabled.
- The same button remains visible across multiple DOM updates.
- YouTube changes its interface or button selectors.
- The extension is reloaded or disabled through Chrome's extension settings.

Testing will focus on functionality, reliability, performance, and compatibility with YouTube's current webpage structure.

## 10. Limitations and Considerations

- The extension can only click supported skip buttons that are available on the webpage.
- Unskippable advertisements cannot be automatically skipped using this method.
- YouTube may change its DOM structure or CSS selectors, requiring future maintenance.
- The extension's effectiveness may vary depending on YouTube's interface and advertisement formats.
- The initial implementation will target Google Chrome desktop, not the YouTube mobile application.
- The extension should request only the permissions necessary for its functionality and comply with applicable Chrome Web Store policies.

## 11. Future Enhancements

Potential future improvements include:

- A modern popup UI with an enable/disable toggle.
- Persistent user preferences using Chrome Storage.
- An advertisement skip counter and basic usage statistics.
- Improved handling of YouTube's single-page navigation.
- Better selector management and error handling.
- Optional notifications and configurable settings.
- Performance optimization and broader compatibility testing.

## 12. Expected Outcome

The expected outcome is a functional Chrome extension that automatically clicks YouTube's Skip Ad button whenever a supported button becomes available.

The project will provide a practical solution to repetitive manual interaction during YouTube playback while serving as a foundation for further browser-extension development and feature expansion.

**Project Goal:** To make YouTube video playback more convenient by automating the manual Skip Ad button interaction through a lightweight, user-friendly Chrome extension.
