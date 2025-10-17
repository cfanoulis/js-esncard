interface ESNcardApiResponse {
	code: string;
	tid: string;
	"expiration-date": string;
	status: string;
	"section-code": string;
	"activation date": string;
}

export interface ESNcard {
	/**
	 * The ESNcard's barcode
	 */
	code: string;
	/**
	 * The card's status,
	 * @enum ESNcardStatus
	 */
	status: ESNcardStatus;
	/**
	 * The expiration date for the card, as registered on esncard.org
	 */
	expirationDate: Date;
	/**
	 * The section code that was registered on the card on esncard.org
	 */
	sectionCode: string;
	/**
	 * The date on which this card was registered on esncard.org
	 */
	activationDate: Date;
}

export enum ESNcardStatus {
	/**
	 * This card has lapsed
	 */
	INACTIVE = "inactive",
	/**
	 * This card is registered on esncard.org, active and entitled to benefits
	 */
	ACTIVE = "active",
	/**
	 * This card exists but has not yet been registered on esncard.org
	 */
	AVAILABLE = "available",
}

/**
 * Call the ESNcard API to get basic information about a card
 * @param cardnumber The 11-character ESNcard barcode
 * @returns
 */
export async function esncard(cardnumber: string): Promise<ESNcard> {
	if (!/^[A-Z0-9]{11}$/i.test(cardnumber)) {
		throw new Error("Invalid ESNcard number");
	}

	const resp = await fetch(
		`https://esncard.org/services/1.0/card.json?code=${cardnumber}`
	);

	if (!resp.ok) {
		throw new Error(
			`Failed to fetch ESNcard data: ${resp.status} ${resp.statusText}`
		);
	}

	const data = (await resp.json()) as ESNcardApiResponse[];
	if (data.length === 0) {
		throw new Error("ESNcard invalid or not found");
	}

	const [cardData] = data;

	return {
		code: cardData!.code,
		expirationDate: new Date(Date.parse(cardData!["expiration-date"])),
		status: cardData!.status as ESNcardStatus,
		sectionCode: cardData!["section-code"],
		activationDate: new Date(Date.parse(cardData!["activation date"])),
	};
}
