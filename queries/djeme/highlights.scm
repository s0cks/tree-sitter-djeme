; Comments
[
  (comment)
  (block_comment)
] @comment

; Literals
(boolean) @boolean
(number) @number
(escape_sequence) @string.escape

[
  (string)
  (multiline_string)
] @string

; Quote / Quasiquote / Unquote
[
  "'"
  "`"
  ","
  ",@"
] @operator

(quote
  (symbol) @string.special.symbol)

; Delimiters
[
  "("
  ")"
  "#("
] @punctuation.bracket

; Named format placeholders: %(key)s
((format_named
  "%(" @punctuation.special
  (format_key) @property
  ")" @punctuation.special
  (format_spec) @type)
  (#set! priority 110))

; Positional format placeholders: %s, %d, %%
((format_positional) @string.special
  (#set! priority 110))

; Special forms
(list
  .
  (symbol) @keyword
  (#any-of? @keyword
    "define" "lambda" "let" "let*" "begin" "set!"
    "if" "when" "unless" "cond" "case" "else"
    "and" "or" "quote" "quasiquote" "unquote" "unquote-splicing"))

; Function definition names: (define (foo ...) ...) and (define foo ...)
(list
  .
  (symbol) @_kw
  (#eq? @_kw "define")
  .
  (list
    .
    (symbol) @function))

(list
  .
  (symbol) @_kw
  (#eq? @_kw "define")
  .
  (symbol) @variable)

; Builtin functions
(list
  .
  (symbol) @function.builtin
  (#any-of? @function.builtin
    "+" "-" "*" "%" "=" "<" ">="
    "eq?" "equal?" "null?" "pair?" "not"
    "cons" "car" "cdr" "list" "append"
    "make-table" "table-set!" "table-ref" "table-has?" "table-empty?"
    "node-kind" "node-field" "node-name-span" "node-missing?" "node-span"
    "span-text" "print!" "parse"))

; General function calls: first symbol in a list
(list
  .
  (symbol) @function.call)

; General symbols
(symbol) @variable
