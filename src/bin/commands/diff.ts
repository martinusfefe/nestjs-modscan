import { resolve } from 'path'
import { readFile, writeFile } from 'fs/promises'
import { Argv } from 'yargs'
import { diffEndpointSets } from '../..'

export const diffCommand = async (yargs: Argv) => {
  const argv = await yargs
    .option('source', {
      alias: 's',
      type: 'string',
      description: 'Path to the input extracted controllers JSON file',
      demandOption: true,
    })
    .option('target', {
      alias: 't',
      type: 'string',
      description: 'Path to the output extracted controllers JSON file',
      demandOption: true,
    })
    .option('output', {
      alias: 'o',
      type: 'string',
      description: 'Path to output file (defaults to stdout)',
      default: '',
    }).argv

  const sourcePath = resolve(argv.source)
  const targetPath = resolve(argv.target)

  const sourceDataContent = await readFile(sourcePath, 'utf-8')
  const sourceData = JSON.parse(sourceDataContent)

  const targetDataContent = await readFile(targetPath, 'utf-8')
  const targetData = JSON.parse(targetDataContent)

  const diff = diffEndpointSets(sourceData, targetData)

  const outputPath = argv.output ? resolve(argv.output) : null

  if (outputPath) {
    await writeFile(outputPath, JSON.stringify(diff, null, 2), 'utf-8')
    console.log(`Diff written to ${outputPath}`)
  } else {
    console.log(JSON.stringify(diff, null, 2))
  }
}
