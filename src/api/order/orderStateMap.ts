import {
  Approved,
  Created,
  Rejected,
  Shipped,
} from "@game-of-techs/core/domain/model/OrderState";

export type OrderStateMap = { [index: string]: { [index: string]: string } };
const stateTransitions: OrderStateMap = {
  [Created.name]: {
    approve: Approved.name,
    reject: Rejected.name,
  },
  [Rejected.name]: {},
  [Approved.name]: {
    ship: Shipped.name,
  },
  [Shipped.name]: {},
};

export function getLinks(state: string, id: string) {
  const nextStates = stateTransitions[state];
  const links = Object.keys(nextStates).reduce(
    (acc, state) => {
      acc[state] = `/orders/${id}/${state}`;
      return acc;
    },
    { self: `/orders/${id}` } as { [key: string]: string },
  );
  return links;
}
