#!/usr/bin/env node
import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import { extractCommand, diffCommand } from './commands'

const main = async () => {
  await yargs(hideBin(process.argv))
    .command('extract', 'Extract controllers from a TypeScript project', extractCommand)
    .command('diff', 'Diff controllers between two TypeScript projects', diffCommand)
    .help().argv
}

main().catch((err) => {
  console.error('Error:', err)
  process.exit(1)
})
