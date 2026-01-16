import { ExtractEndpointParams } from "./base";

import { HttpTransport } from "./http";
import { RpcTransport } from "./rpc";

const httpTransportParser = new HttpTransport();
const rpcTransportParser = new RpcTransport();

export const resolveEndpoint = (params: ExtractEndpointParams) => {
    const httpEndpoint = httpTransportParser.extractEndpoint(params);
    const rpcEndpoint = rpcTransportParser.extractEndpoint(params);

    return httpEndpoint ?? rpcEndpoint;
}

export type Endpoint = Exclude<ReturnType<typeof resolveEndpoint>, undefined>;