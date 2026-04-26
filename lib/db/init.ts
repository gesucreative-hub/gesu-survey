import * as SQLite from 'expo-sqlite';
import { 
  CREATE_QUESTION_TEMPLATE_TABLE, 
  CREATE_RESPONDENT_TABLE, 
  CREATE_INTERVIEW_SESSION_TABLE, 
  CREATE_TRANSCRIPT_DETAIL_TABLE 
} from './schema';

export async function initDatabase() {
  const db = await SQLite.openDatabaseAsync('gesusurvey.db');

  await db.execAsync(CREATE_QUESTION_TEMPLATE_TABLE);
  await db.execAsync(CREATE_RESPONDENT_TABLE);
  await db.execAsync(CREATE_INTERVIEW_SESSION_TABLE);
  await db.execAsync(CREATE_TRANSCRIPT_DETAIL_TABLE);

  return db;
}
