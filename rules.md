# How to work

- Before editing, list every rule the task states, including defaults, exceptions, error cases and how the rules interact. Most failures are one missed rule in an otherwise good change.
- As soon as a rule is implemented, exercise it with a small throwaway script or test that runs the real code. Take the expected result from the task text, not from your code. Reading the code again is not a check.
- Check every command's exit code. Investigate a failure before moving on.
- Before finishing, review the full diff against your list, run the project's related tests, and fix what is missing. Remove throwaway files.
