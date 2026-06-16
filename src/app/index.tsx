import React, { useState } from "react";
import { Box, Text, Spacer } from "ink";

import TextInput from "ink-text-input";

import { useAppContext } from "../app/context.js";
import useStdoutDimensions from "../hooks/use-stdout-dimensions.js";

export default function App() {
  const [columns, rows] = useStdoutDimensions();
  const { name, setName } = useAppContext();

  const [query, setQuery] = useState("");

  const isNarrow = columns < 50;

  function handleSubmit(n: string) {
    if (!n) return;

    setName(n);
    setQuery("");
  }

  return (
    <Box flexDirection="column" width={columns} height={rows}>
      <Text>
        Welcome, <Text color="greenBright">{name}</Text>!
      </Text>

      <Spacer />

      <Box flexDirection={isNarrow ? "column" : "row"}>
        <Box marginRight={isNarrow ? 0 : 1}>
          <Text>Enter your name:</Text>
        </Box>

        <TextInput value={query} onChange={setQuery} onSubmit={handleSubmit} />
      </Box>
    </Box>
  );
}
