import { List } from "./styles";

import type { ListCardProps } from "./types";

// Lista em cartão único com divisórias; as linhas usam ListRow de ./styles
const ListCard = ({ children, ...props }: ListCardProps) => <List {...props}>{children}</List>;

export default ListCard;
