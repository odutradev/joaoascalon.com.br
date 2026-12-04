import { List } from "./styles";

import type { ListCardProps } from "./types";

const ListCard = ({ children, ...props }: ListCardProps) => <List {...props}>{children}</List>;

export default ListCard;
