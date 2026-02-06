import * as vscode from 'vscode';

let added = 0;
let deleted = 0;
let edited = 0;

let statusBar: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {

  statusBar = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    100
  );

  statusBar.show();

  vscode.workspace.onDidChangeTextDocument((event) => {

    for (const change of event.contentChanges) {

      const addedLines = change.text.split('\n').length - 1;
      const removedLines = change.range.end.line - change.range.start.line;

      if (addedLines > removedLines) {
        added += addedLines - removedLines;
      }
      else if (removedLines > addedLines) {
        deleted += removedLines - addedLines;
      }
      else {
        edited++;
      }

      statusBar.text = `➕ ${added}  ➖ ${deleted}  ✏ ${edited}`;
      console.log(`Added:${added} Deleted:${deleted} Edited:${edited}`);
    }
  });

  context.subscriptions.push(statusBar);
}

export function deactivate() {}
