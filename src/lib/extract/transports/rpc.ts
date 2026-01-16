import { extractNamedArg } from '../utils/extract-named-arg'
import { BaseEndpoint, BaseTransport, ExtractEndpointParams } from './base'

const RPC_DECORATORS = new Set(['JetStreamConsumer', 'JetStreamSubscribe', 'NatsConsumer', 'MessagePattern'])

export interface RpcEndpoint extends BaseEndpoint {
  transport: 'rpc'

  subject: string
  durable?: string
  queue?: string
}

export class RpcTransport implements BaseTransport<RpcEndpoint> {
  get transport() {
    return 'rpc' as const
  }

  extractEndpoint({ moduleName, controllerDecl, method, decorator, name }: ExtractEndpointParams) {
    if (!RPC_DECORATORS.has(name)) {
      return undefined
    }

    const args = decorator.getArguments()

    return {
      transport: 'rpc',
      module: moduleName,
      controller: controllerDecl.getName()!,
      methodName: method.getName(),
      subject: args[0]?.getText()?.replace(/['"`]/g, ''),
      durable: extractNamedArg(args, 'durable'),
      queue: extractNamedArg(args, 'queue'),
    } satisfies RpcEndpoint
  }
}
