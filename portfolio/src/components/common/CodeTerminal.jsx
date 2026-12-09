import { Fragment } from "react";
import "./CodeTerminal.css";

/** Renders a string or an array of strings as syntax-highlighted JS. */
function CodeValue({ value }) {
  if (Array.isArray(value)) {
    return (
      <>
        [
        {value.map((item, index) => (
          <Fragment key={item}>
            {index > 0 && ", "}
            <CodeValue value={item} />
          </Fragment>
        ))}
        ]
      </>
    );
  }

  return <span className="syntax-string">"{value}"</span>;
}

/**
 * A decorative editor window that displays `const <variableName> = { ... };`
 * built from a plain object. Long lines wrap with a hanging indent.
 */
export default function CodeTerminal({ fileName, variableName, value }) {
  const entries = Object.entries(value);

  return (
    <div className="code-terminal">
      <div className="code-terminal__header">
        <span className="code-terminal__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="code-terminal__title">{fileName}</span>
      </div>

      <code className="code-terminal__body">
        <span className="code-terminal__line">
          <span className="syntax-keyword">const</span> <span className="syntax-variable">{variableName}</span> ={" "}
          {"{"}
        </span>

        {entries.map(([key, entryValue], index) => (
          <span key={key} className="code-terminal__line code-terminal__line--indented">
            <span className="syntax-key">{key}</span>: <CodeValue value={entryValue} />
            {index < entries.length - 1 && ","}
          </span>
        ))}

        <span className="code-terminal__line">{"};"}</span>
      </code>
    </div>
  );
}
