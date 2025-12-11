import { filterStocksByPrice, OperateOnStock, searchStock } from "./utils/Service.js";
import input from 'analiza-sync'

let connected = true
while(connected){
    console.log(`
Search for a stock by name or id = 1
Show all stocks above or below a given price = 2
Buy or sell a stock = 3
Exit = 4
        `);
    const click = input(``)
    switch(click){
        case '1':
            const identifier = input(`enter name or id`)
            console.log(searchStock(identifier))
            break;
        case '2':
            const givenPrice = input(`Price according to which this is the filter`)
            const above = input(`1 to check for a high price or nothing to check for a low price`)
            console.log(filterStocksByPrice(givenPrice,above))
            break;
        case '3':
            const operation = input(`Do you want to sell or buy?`)
            const value = input(`What is the product name or ID?`)
            OperateOnStock(operation,value)
            break;
        case '4':
            connected = false
            break;
        default:
            console.log(`Type a valid value between 1 and 4.`);
    }
}
