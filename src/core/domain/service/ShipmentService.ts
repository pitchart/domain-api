import Order from '../model/Order';

export interface ShipmentService {
    ship(order: Order): void;
}
