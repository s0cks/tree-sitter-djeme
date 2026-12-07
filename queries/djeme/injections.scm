((multiline_string_content) @injection.content
  (#set! injection.language "djot")
  (#set! injection.include-children))

; Highlight ;; doc-comments as Djot (stripping the leading ;;)
(((comment) @injection.content)
  (#match? @injection.content "^;;")
  (#offset! @injection.content 0 2 0 0)
  (#set! injection.language "djot")
  (#set! injection.combined))
