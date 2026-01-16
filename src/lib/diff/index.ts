import { Endpoint } from "../extract/transports"
import { sortedStringify } from "./utils/objects"

export const diffEndpointSets = (sourceEndpoints: Endpoint[], targetEndpoints: Endpoint[]) => {
  const sourceEndpointSet = new Set(sourceEndpoints.map((ep: Endpoint) => sortedStringify(ep)))
  const targetEndpointSet = new Set(targetEndpoints.map((ep: Endpoint) => sortedStringify(ep)))

  const added = targetEndpoints.filter((ep: Endpoint) => !sourceEndpointSet.has(sortedStringify(ep)))
  const removed = sourceEndpoints.filter((ep: Endpoint) => !targetEndpointSet.has(sortedStringify(ep)))

  const diff = { added, removed }

  return diff
}

export type EndpointDiff = ReturnType<typeof diffEndpointSets>