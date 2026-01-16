import { Node, ts } from 'ts-morph'

export function extractNamedArg(args: Node<ts.Node>[], name: string): string | undefined {
  for (const arg of args) {
    if (!arg || !arg.getText) continue
    const text = arg.getText()
    if (text.includes(`${name}:`)) {
      return text.split(`${name}:`)[1].split(',')[0].trim().replace(/['"`]/g, '')
    }
  }
}