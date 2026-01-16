import { Project, Node } from 'ts-morph'
import { Endpoint, resolveEndpoint } from './transports'
import { resolveNestClass } from './utils/resolve-nest-class'

export function extractControllersFromProject(tsConfigFilePath: string) {
  const project = new Project({
    tsConfigFilePath,
  })

  const endpoints: Endpoint[] = []

  for (const sourceFile of project.getSourceFiles()) {
    for (const cls of sourceFile.getClasses()) {
      const moduleDecorator = cls.getDecorator('Module')
      if (!moduleDecorator) continue

      const moduleName = cls.getName() ?? '<anonymous>'

      const arg = moduleDecorator.getArguments()[0]
      if (!arg || !Node.isObjectLiteralExpression(arg)) continue

      const controllersProp = arg.getProperty('controllers')
      if (!controllersProp || !Node.isPropertyAssignment(controllersProp)) continue

      const initializer = controllersProp.getInitializer()
      if (!initializer || !Node.isArrayLiteralExpression(initializer)) continue

      for (const element of initializer.getElements()) {
        const controllerDecl = resolveNestClass(element)

        if (!controllerDecl) continue

        const controllerDecorator = controllerDecl.getDecorator('Controller')
        const controllerPath = controllerDecorator?.getArguments()[0]?.getText()?.replace(/['"`]/g, '') ?? ''

        for (const method of controllerDecl.getMethods()) {
          for (const decorator of method.getDecorators()) {
            const name = decorator.getName()

            const endpoint = resolveEndpoint({
              moduleName,
              controllerDecl,
              controllerPath,
              method,
              decorator,
              name,
            })

            if (endpoint) {
              endpoints.push(endpoint)
            }
          }
        }
      }
    }
  }

  endpoints.sort((a, b) => `${a.controller}${a.methodName}`.localeCompare(`${b.controller}${b.methodName}`))

  return endpoints
}
