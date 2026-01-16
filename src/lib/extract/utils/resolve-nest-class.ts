import {
  Node,
  ClassDeclaration,
  CallExpression,
  ArrowFunction,
  Expression,
} from 'ts-morph';

/**
 * Resolve a NestJS controller / provider class from a @Module array element.
 * Handles:
 *  - Direct identifiers
 *  - Imported / re-exported symbols
 *  - forwardRef(() => Class)
 *  - Basic spreads
 *
 * Returns null if the class cannot be resolved statically.
 */
export function resolveNestClass(
  element: Expression,
): ClassDeclaration | null {
  // Case 1: Direct reference (UsersController)
  const direct = resolveFromExpression(element);
  if (direct) return direct;

  // Case 2: forwardRef(() => UsersController)
  if (Node.isCallExpression(element)) {
    return resolveForwardRef(element);
  }

  // Case 3: Spread (...Controllers)
  if (Node.isSpreadElement(element)) {
    return resolveFromExpression(element.getExpression());
  }

  return null;
}

/* ---------------------------------- */
/* Internals                           */
/* ---------------------------------- */

function resolveFromExpression(
  expr: Expression,
): ClassDeclaration | null {
  // Resolve via type -> symbol (most reliable)
  const type = expr.getType();
  const symbol = type.getSymbol();

  if (!symbol) return null;

  for (const decl of symbol.getDeclarations()) {
    if (Node.isClassDeclaration(decl)) {
      return decl;
    }
  }

  return null;
}

function resolveForwardRef(
  call: CallExpression,
): ClassDeclaration | null {
  const callee = call.getExpression();
  if (!Node.isIdentifier(callee)) return null;
  if (callee.getText() !== 'forwardRef') return null;

  const arg = call.getArguments()[0];
  if (!arg || !Node.isArrowFunction(arg)) return null;

  return resolveArrowBody(arg);
}

function resolveArrowBody(
  fn: ArrowFunction,
): ClassDeclaration | null {
  const body = fn.getBody();

  // () => Class
  if (Node.isIdentifier(body)) {
    return resolveFromExpression(body);
  }

  // () => ({ ... }) — unsupported
  if (Node.isObjectLiteralExpression(body)) {
    return null;
  }

  return null;
}