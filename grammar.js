/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "djeme",

  extras: ($) => [/\s+/, $.comment, $.block_comment],

  rules: {
    program: ($) => repeat($._form),

    _form: ($) =>
      choice(
        $.list,
        $.vector,
        $.quote,
        $.quasiquote,
        $.unquote,
        $.unquote_splicing,
        $.boolean,
        $.number,
        $.string,
        $.multiline_string,
        $.symbol,
      ),

    comment: ($) => token(seq(";", /[^\r\n]*/)),

    // Nested #| ... |# block comments
    block_comment: ($) =>
      seq(
        "#|",
        repeat(choice($.block_comment, /[^#|]+/, /#[^|]/, /\|[^#]/)),
        "|#",
      ),

    list: ($) => seq("(", repeat($._form), ")"),

    vector: ($) => seq("#(", repeat($._form), ")"),

    quote: ($) => seq("'", $._form),

    quasiquote: ($) => seq("`", $._form),

    unquote: ($) => seq(",", $._form),

    unquote_splicing: ($) => seq(",@", $._form),

    boolean: ($) => token(choice("#t", "#f", "#true", "#false")),

    number: ($) =>
      token(
        choice(
          /[+-]?\d+\.\d+([eE][+-]?\d+)?/,
          /[+-]?\d+[eE][+-]?\d+/,
          /[+-]?\d+/,
          /#x[0-9a-fA-F]+/,
          /#b[01]+/,
          /#o[0-7]+/,
        ),
      ),

    string: ($) =>
      seq(
        '"',
        repeat(
          choice(
            $.format_placeholder,
            $.escape_sequence,
            token.immediate(prec(1, /[^"\\%]+/)),
            token.immediate(prec(1, /%[^(sdfxXci%]/)),
          ),
        ),
        '"',
      ),

    multiline_string: ($) =>
      seq("|||", optional($.multiline_string_content), "|||"),

    multiline_string_content: ($) =>
      repeat1(
        choice(
          $.format_placeholder,
          $.escape_sequence,
          token.immediate(prec(1, /[^|\\%]+/)),
          token.immediate(prec(1, /\|[^|\\%]/)),
          token.immediate(prec(1, /\|\|[^|\\%]/)),
          token.immediate(prec(1, /%[^(sdfxXci%]/)),
        ),
      ),

    format_placeholder: ($) => choice($.format_named, $.format_positional),

    // %(key)s -> "%(", key, ")", spec
    format_named: ($) =>
      seq(
        token.immediate(prec(2, "%(")),
        $.format_key,
        token.immediate(")"),
        $.format_spec,
      ),

    format_key: ($) => token.immediate(/[^)\r\n]+/),

    format_spec: ($) => token.immediate(/[sdfxXci]/),

    // %s, %d, %%
    format_positional: ($) => token.immediate(prec(2, seq("%", /[sdfxXci%]/))),

    escape_sequence: ($) =>
      token.immediate(
        seq(
          "\\",
          choice(/[ntr\\"abfv|]/, /x[0-9a-fA-F]{2}/, /u[0-9a-fA-F]{4}/),
        ),
      ),

    // Standard Scheme identifier characters (excluding delimiters and whitespace)
    symbol: ($) =>
      token(prec(-1, /[^\s()\[\]{}",'`;#|\\][^\s()\[\]{}",'`;#\\]*/)),
  },
});
