; Indent special forms by 2 spaces
(list
  .
  (symbol) @_kw
  (#any-of? @_kw
    "define" "lambda" "let" "let*" "begin"
    "if" "when" "unless" "cond" "case") @indent.begin)

(list
  ")" @indent.end)

(vector
  "]" @indent.end)

; Align standard function call arguments
(list) @indent.align

; Do not re-indent inside multiline strings
(multiline_string) @indent.ignore
