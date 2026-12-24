import type { Catalog } from '../registry';

/** Korean – projectfiles. */
export default {
  'Dateien': '파일',
  '{n} Dateien': { other: '파일 {n}개' },
  'Gelöscht': '삭제됨',
  'Herunterladen': '다운로드',
  'Löschen': '삭제',
  '„{path}“ endgültig löschen?': '“{path}” 파일을 영구 삭제할까요?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': '아직 파일이 없어요. Claude가 여기에 Claude 프로젝트의 지침과 지식 파일, 또는 저장소의 파일을 보관해요 (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
