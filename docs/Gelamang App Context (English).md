# **AGENT CONTEXT & PRODUCT DESCRIPTION**

**Project Name:** GesuSurvey

**Domain:** Academic Research, Field Survey & Interview

**Author Persona:** PhD Researcher in Business & Tourism

## **1\. PROJECT CONTEXT & BACKGROUND**

This application is a qualitative field data collection tool designed to validate the *Lean Canvas* of the "Gelamang" startup, a local tourist attraction marketplace in Lombok, West Nusa Tenggara, Indonesia.

The users of this app are enumerators or researchers who will interview B2B vendors (e.g., Tourism Awareness Groups/Pokdarwis, tourism village managers, local rental service owners). Field conditions often have unstable internet connectivity, so the application must prioritize **offline-first** functionality.

## **2\. APP OBJECTIVE**

To build a simple Android application that serves as a "Smart Interview Assistant". This application must be able to display dynamic interview questions **flexibly inputted by the user**, record audio locally, convert speech to text (Speech-to-Text), and save notes (observations) into a local database that can later be exported.

## **3\. CORE FEATURES / FUNCTIONAL REQUIREMENTS**

* **Feature 1: Respondent Profile Management (CRUD)**  
  * Input form for vendor demographic data: Vendor Name, Owner Name, Service Category, Location/Village, and Contact Number.  
* **Feature 2: Questionnaire List Management (CRUD)**  
  * A dedicated interface for researchers to add, edit, delete, and reorder interview questions. No questions should be *hardcoded*.  
* **Feature 3: Dynamic Interview Guide UI**  
  * Displays the list of questions dynamically arranged by the researcher.  
  * The UI must allow the researcher to *swipe* or press Next/Previous buttons to navigate between questions smoothly without interrupting the ongoing audio recording.  
* **Feature 4: Audio Recording & Speech-to-Text (STT)**  
  * A Record button integrated into each interview session.  
  * Use Android Native Speech Recognizer or similar APIs to record and transcribe answers in *real-time* or save local recordings to be transcribed later.  
* **Feature 5: Field Notes / Annotations**  
  * A text area below each question so the researcher can manually type answer *highlights*, body language observations (qualitative notes), or important keywords while the recording is running.  
* **Feature 6: Local Storage & Export**  
  * Save all question templates, respondent data, transcripts, and audio in local storage.  
  * Export Feature: Generate structured .csv or .txt files containing \[Question\] \- \[Transcript/Answer Notes\] pairs for analysis in qualitative data analysis software (such as NVivo or Atlas.ti).

## **4\. DATA MODEL (DRAFT FOR AGENT)**

**Entity: QuestionTemplate**

* id (UUID)  
* order\_number (Integer)  
* question\_text (String)

**Entity: Respondent**

* id (UUID)  
* vendor\_name (String)  
* owner\_name (String)  
* category (String)  
* location (String)  
* contact (String)  
* interview\_date (Timestamp)

**Entity: InterviewSession**

* id (UUID)  
* respondent\_id (UUID \- Foreign Key)  
* audio\_file\_path (String)  
* status (Enum: IN\_PROGRESS, COMPLETED)

**Entity: TranscriptDetail**

* id (UUID)  
* session\_id (UUID \- Foreign Key)  
* question\_id (UUID \- Foreign Key)  
* question\_text\_snapshot (String \- Stores the question text at the time the interview was conducted to prevent data inconsistency if the original template is modified in the future)  
* transcribed\_text (String)  
* researcher\_notes (String)

## **5\. DYNAMIC QUESTION HANDLING (STRICT RULE)**

The Agent must design this application to be 100% flexible in handling interview questions.

* **NO** variables, parameters, or *strings* should be *hardcoded* for the question list.  
* Upon fresh installation, the application must be in an *empty state* regarding the instrument list and provide a UI that guides the researcher to create their own *"New Interview Template"*.  
* The user (researcher) is in full control of the questions they want to ask in the field.

## **6\. TECHNICAL STACK & CONSTRAINTS**

The application will be built using a simplified, highly efficient **React Native with Expo** stack, focusing on local-first capabilities and robust native integrations.

**Core Framework & Environment:**

* **Framework:** React Native with Expo.  
* **Routing:** Expo Router for straightforward file-based navigation between the Dashboard, Questionnaire Builder, and Interview Session.  
* **Language:** TypeScript for type safety across the mobile codebase.

**Data & Storage (Local-First):**

* **Database:** expo-sqlite for structured local data storage (handling the relational mapping of Respondents, Questions, and Transcripts).  
* **File Management:** expo-file-system to save local audio chunks and generate .csv/.txt export files.  
* **Exporting:** expo-sharing to easily share the exported data files via email or messaging apps.

**Native Capabilities:**

* **Multimedia:** expo-av for robust voice capture in the background and playback functionalities.  
* **Haptics:** expo-haptics for tactile feedback during the interview (e.g., vibrating when recording starts/stops to minimize looking at the screen).

**UI & Experience:**

* **Icons:** Lucide React Native.  
* **Design:** Clean, high-contrast, and *low-light friendly* using react-native-safe-area-context to ensure readability outdoors (in the field). No heavy animation libraries are strictly required to keep the build lightweight.  
* **Permissions:** Built-in Expo permission handling for RECORD\_AUDIO and file management.