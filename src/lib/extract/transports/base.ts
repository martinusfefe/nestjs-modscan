import { ClassDeclaration, Decorator, MethodDeclaration } from 'ts-morph'

export interface BaseEndpoint {
  transport: string
  module: string
  controller: string
  methodName: string
} 


export interface ExtractEndpointParams {
  moduleName: string
  controllerDecl: ClassDeclaration
  controllerPath: string
  method: MethodDeclaration
  decorator: Decorator
  name: string
}

export interface BaseTransport<Endpoint extends BaseEndpoint = BaseEndpoint> {
  transport: Endpoint['transport']
  extractEndpoint(params: ExtractEndpointParams): Endpoint | undefined
}
