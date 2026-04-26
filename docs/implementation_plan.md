# GesuSurvey App Implementation Plan

## 1. Objective
To build a local-first, dynamic Android application using Expo and React Native for conducting field surveys and interviews. The app will allow researchers to create custom questionnaires, record audio, transcribe speech, take field notes, and export data without relying on a constant internet connection.

## 2. Scope

### MUST
*   Set up an Expo project with TypeScript and Expo Router.
*   Implement an SQLite database with the specified data model (`QuestionTemplate`, `Respondent`, `InterviewSession`, `TranscriptDetail`).
*   Implement CRUD functionality for Questionnaire Templates (no hardcoded questions).
*   Implement CRUD functionality for Respondent Profiles.
*   Build a Dynamic Interview Guide UI with swipe or next/previous navigation.
*   Implement audio recording using `expo-av`.
*   Implement Field Notes functionality below each question during an interview.
*   Implement data export to `.csv` or `.txt` using `expo-file-system` and `expo-sharing`.
*   Ensure full offline-first functionality.

### SHOULD
*   Integrate a Speech-to-Text (STT) mechanism (Android Native Speech Recognizer or similar).
*   Add haptic feedback (`expo-haptics`) for recording status changes to minimize screen interaction.
*   Implement a high-contrast, low-light friendly UI using `react-native-safe-area-context` and a clear design system.

### MUST NOT
*   Hardcode any interview questions or template structures.
*   Rely on cloud storage or external APIs as the primary data store.
*   Use heavy animation libraries to keep the application lightweight.

## 3. Definition of Done
*   The application can be built and installed on an Android device (via Expo Go or as an APK/AAB).
*   A user can successfully create a new interview template with multiple custom questions.
*   A user can add and manage respondent profiles.
*   A user can initiate an interview session linking a respondent to a template.
*   During an interview session, the user can navigate between questions, record audio, and type field notes simultaneously.
*   After the interview, the user can successfully export the interview data (notes, transcriptions, and respondent info) to a CSV/TXT file and share it via native share dialogs.

## 4. File Touch List (Initial Scaffolding)
*   `app/_layout.tsx`: Main application layout and navigation shell.
*   `app/index.tsx`: Dashboard / Home screen showing recent respondents and quick actions.
*   `app/respondents/index.tsx`: List of respondents.
*   `app/respondents/[id].tsx`: Respondent details and edit form.
*   `app/templates/index.tsx`: List of questionnaire templates.
*   `app/templates/[id].tsx`: Questionnaire builder (add/edit/reorder questions).
*   `app/interview/[respondentId]/[templateId].tsx`: Active Interview Session UI.
*   `lib/db/schema.ts`: SQLite schema definitions and initial setup.
*   `lib/db/queries.ts`: SQLite CRUD operations for all entities.
*   `lib/utils/export.ts`: CSV/TXT generation and sharing logic.
*   `components/ui/`: Reusable UI components (buttons, inputs, cards, typography).
*   `app.json`: Expo configuration, permissions (`RECORD_AUDIO`), and plugins.

## 5. QA Steps
1.  **Fresh Install:** Verify the app starts with an empty state and prompts the user to create an interview template.
2.  **Template Builder:** Create a template, add 3 unique questions, reorder them, and save.
3.  **Respondent Management:** Add a respondent with all required demographic fields.
4.  **Interview Session:** Start an interview. Navigate between the 3 questions using the UI.
5.  **Recording & Haptics:** Test starting and stopping audio recording; verify haptic feedback occurs.
6.  **Field Notes:** Enter text notes for each question while the recording is active.
7.  **Data Persistence:** Close and reopen the app to ensure data and notes are saved locally.
8.  **Export:** Finish the interview and trigger the export feature. Verify the exported `.csv` file contains the correct questions, notes, and respondent information.

## 6. Risks
*   **Offline Speech-to-Text (STT):** React Native Expo does not have a fully robust built-in offline STT solution without native configuration. *Mitigation:* Focus on reliable audio recording first. Investigate using `@react-native-voice/voice` via custom development builds, or simply implement a "transcribe later" local workflow if real-time offline STT is technically prohibitive.
*   **Background Audio Recording:** OS restrictions might stop the recording if the app is minimized for a long time. *Mitigation:* Configure Expo AV audio sessions appropriately (e.g., `staysActiveInBackground`) and advise users to keep the app in the foreground during critical interviews.
*   **Database Migrations:** Handling SQLite schema changes in an offline app can be tricky for future updates. *Mitigation:* Implement a robust schema versioning and migration strategy in `lib/db/schema.ts` from day one.

## 7. Phases

### Phase 1: Project Setup & Core Scaffold
*   Initialize Expo application with TypeScript and Expo Router.
*   Set up UI framework, colors, and typography (low-light friendly).
*   Initialize `expo-sqlite` and define the database schema (`lib/db/schema.ts`).
*   Create basic navigation structure (Dashboard, Respondents, Templates, Interview).

### Phase 2: Data Management (CRUD)
*   Implement `QuestionTemplate` CRUD operations and UI builder.
*   Implement `Respondent` CRUD operations and UI.
*   Ensure all forms are fully functional and save to the local SQLite database.

### Phase 3: Interview Session & Audio Recording
*   Build the Dynamic Interview Guide UI (swipe/next/previous navigation).
*   Integrate `expo-av` for audio recording during the session.
*   Implement `expo-haptics` for tactile feedback on recording state changes.

### Phase 4: Field Notes & Session Persistence
*   Add the Field Notes text area to the interview UI.
*   Implement the logic to persist the `InterviewSession` and `TranscriptDetail` records when an interview completes.
*   Handle app backgrounding and audio session configuration.

### Phase 5: Export & Polish
*   Implement `expo-file-system` and `expo-sharing` to export data to CSV/TXT.
*   Conduct end-to-end testing (QA steps).
*   Refine UI/UX and handle edge cases (empty states, errors).

## 8. Backlog
*   Advanced export formats (e.g., direct NVivo or Atlas.ti compatible XML/JSON formats).
*   Cloud sync capability (optional, manual trigger) to back up data to Google Drive or a custom server when an internet connection is available.
*   Audio waveform visualization during recording for visual feedback.
