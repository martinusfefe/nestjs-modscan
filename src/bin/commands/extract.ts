import { resolve } from 'path'
import { extractControllersFromProject } from '../..'
import { writeFile } from 'fs/promises'
import { Argv } from 'yargs'

export const extractCommand = async (yargs: Argv) => {
  const argv = await yargs
    .option('tsconfig', {
      alias: 't',
      type: 'string',
      description: 'Path to the TypeScript config file',
      default: process.cwd() + '/tsconfig.json',
    })
    .option('output', {
      alias: 'o',
      type: 'string',
      description: 'Path to output file (defaults to stdout)',
      default: '',
    }).argv

  const tsconfigPath = resolve(argv.tsconfig)
  const outputPath = argv.output ? resolve(argv.output) : null

  const endpoints = extractControllersFromProject(tsconfigPath)

  if (outputPath) {
    await writeFile(outputPath, JSON.stringify(endpoints, null, 2), 'utf-8')
    console.log(`Endpoints written to ${outputPath}`)
  } else {
    console.log(JSON.stringify(endpoints, null, 2))
  }
}
