import {existsSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';

// The allowlist still checks the original request path. Only the deployed
// client reads stamped copies. The Node graph and development files stay native.
export function workspaceFileResolver(root){
  const client=resolve(root,'.workspace-client');
  const names=new Set(existsSync(client)?readdirSync(client):[]);
  return relative=>{
    if(/^(homework|teacher)\/[\w./-]+\.js$/.test(relative)&&!relative.includes('..')){
      const name=relative.replaceAll('/','-');
      if(names.has(name))return resolve(client,name);
    }
    return resolve(root,relative);
  };
}

export const workspaceAssets = [
  'homework/lesson-links.js',
  'homework/learning-score-editors.js',
  'homework/answer-controls.js',
  'homework/assignment-files.js',
  'homework/mistake-data.js',
  'homework/mistake-list.js',
  'homework/correction-editor.js',
  'homework/assignment-shell.js',
  'homework/assignment-card-template.js',
  'homework/language-mcq.js',
  'homework/weekly-schedule.js',
  'homework/individual-deadlines.js',
  'homework/account-page.js',
  'homework/assignment-counts.css',
  'homework/assignment-editor.js',
  'homework/interactive-slides-map.js',
  'homework/interactive-slides-reader.js',
  'homework/phone-layout.js',
  'homework/phone-menu.css',
  'homework/phone-menu.js',
  'homework/student-assignment-cards.css',
  'homework/student-assignment-cards.js',
  'homework/submission-preview.css',
  'homework/workspace-dialogs.js',
  'homework/workspace-filters.js',
  'homework/workspace-motion.css',
  'homework/workspace-motion.js',
  'homework/workspace-popover.js',
  'homework/workspace-table.js',
  'homework/workspace-undo.js',
  'homework/subject-tools.js',
  'homework/subject-tools.css',
  'homework/tool-window.js',
  'homework/tool-distributions.js',
  'homework/tool-periodic-table.js',
  'homework/tool-formula-sheets.js',
];
