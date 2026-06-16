import CodeMirror from '@uiw/react-codemirror';
import { json, jsonParseLinter } from '@codemirror/lang-json';
import { lintGutter, linter } from '@codemirror/lint';
import { oneDark } from '@codemirror/theme-one-dark';

const lightExtensions = [json(), linter(jsonParseLinter()), lintGutter()];
const darkExtensions  = [json(), linter(jsonParseLinter()), lintGutter(), oneDark];

const JsonEditor = ({ value, onChange, placeholder, readOnly = false, theme = 'light' }) => {
  return (
    <CodeMirror
      value={value || placeholder}
      height="100%"
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        highlightActiveLine: true,
        highlightSelectionMatches: true,
        autocompletion: false,
      }}
      extensions={theme === 'dark' ? darkExtensions : lightExtensions}
      editable={!readOnly}
      onChange={onChange}
    />
  );
};

export default JsonEditor;