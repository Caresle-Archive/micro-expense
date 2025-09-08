import { Input } from "@heroui/react"
import { useWalletStore } from "../../_state/wallet.state"
import moment from "moment"

export default function CreditCardSection() {
	const { update, item } = useWalletStore(state => state)

	if (!item.creditCard) return <></>

	return (
		<div className="flex items-center gap-2">
			<Input
				label="Credit limit"
				type="number"
				min={0}
				value={item?.creditLimit?.toString() ?? "0"}
				onChange={e =>
					update({ item: { ...item, creditLimit: +e.target.value } })
				}
			/>
			<Input
				label="Cut off date"
				type="date"
				value={
					item?.cutOffDate ? moment(item.cutOffDate).format("YYYY-MM-DD") : ""
				}
				onChange={e => {
					const date = moment.utc(e.target.value).toDate()
					return update({ item: { ...item, cutOffDate: date } })
				}}
			/>
		</div>
	)
}
