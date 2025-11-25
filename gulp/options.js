'use strict'

function parseArguments(args) {
  var baseCommit = 'HEAD^'

  var baseCommitOptionIndex = args.indexOf('--base-commit')
  if (baseCommitOptionIndex > -1 && args.length >= baseCommitOptionIndex + 2) {
    baseCommit = args[baseCommitOptionIndex + 1]
  }

  return {
    baseCommit: baseCommit
  }
}

module.exports = parseArguments(process.argv)
