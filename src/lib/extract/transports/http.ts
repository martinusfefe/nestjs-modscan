import { BaseEndpoint, BaseTransport, ExtractEndpointParams } from './base'

const HTTP_DECORATORS = new Set(['Get', 'Post', 'Put', 'Patch', 'Delete', 'Options', 'Head', 'All'])

interface HttpEndpoint extends BaseEndpoint {
    transport: 'http'
    httpMethod: string
    path: string
}

export class HttpTransport implements BaseTransport<HttpEndpoint> {
  get transport() {
    return 'http' as const
  }

  extractEndpoint({ moduleName, controllerDecl, controllerPath, method, decorator, name }: ExtractEndpointParams) {
    if (!HTTP_DECORATORS.has(name)) {
      return undefined
    }

    return {
      transport: 'http',
      module: moduleName,
      controller: controllerDecl.getName()!,
      methodName: method.getName(),
      httpMethod: name.toUpperCase(),
      path: [controllerPath, decorator.getArguments()[0]?.getText()?.replace(/['"`]/g, '') ?? ''].filter(Boolean).join('/'),
    } satisfies HttpEndpoint
  }
}
