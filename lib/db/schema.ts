export const CREATE_QUESTION_TEMPLATE_TABLE = `
CREATE TABLE IF NOT EXISTS QuestionTemplate (
  id TEXT PRIMARY KEY NOT NULL,
  order_number INTEGER NOT NULL,
  question_text TEXT NOT NULL
);
`;

export const CREATE_RESPONDENT_TABLE = `
CREATE TABLE IF NOT EXISTS Respondent (
  id TEXT PRIMARY KEY NOT NULL,
  vendor_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  category TEXT,
  location TEXT,
  contact TEXT,
  interview_date INTEGER NOT NULL
);
`;

export const CREATE_INTERVIEW_SESSION_TABLE = `
CREATE TABLE IF NOT EXISTS InterviewSession (
  id TEXT PRIMARY KEY NOT NULL,
  respondent_id TEXT NOT NULL,
  audio_file_path TEXT,
  status TEXT NOT NULL,
  FOREIGN KEY (respondent_id) REFERENCES Respondent(id)
);
`;

export const CREATE_TRANSCRIPT_DETAIL_TABLE = `
CREATE TABLE IF NOT EXISTS TranscriptDetail (
  id TEXT PRIMARY KEY NOT NULL,
  session_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  question_text_snapshot TEXT NOT NULL,
  transcribed_text TEXT,
  researcher_notes TEXT,
  FOREIGN KEY (session_id) REFERENCES InterviewSession(id),
  FOREIGN KEY (question_id) REFERENCES QuestionTemplate(id)
);
`;
