import { stockMarket } from "../data/data.js";
import input from 'analiza-sync'

export function searchStock(identifier){
    const stocks = stockMarket.stocks.filter(stock => stock.name == identifier || stock.id == identifier)
    if(stocks == false)
        console.log(identifier);
    return stocks
}

export function filterStocksByPrice(givenPrice, above){
    if (Number.isNaN(Number(givenPrice)))
        return `is not a number`
    if (above){
    const stocks = stockMarket.stocks.filter(stock => stock.currentPrice > givenPrice)
    if(stocks == false)
        console.log(givenPrice);
    return stocks
    }
    else{
    const stocks = stockMarket.stocks.filter(stock => stock.currentPrice < givenPrice)
    if(stocks == false)
        console.log(givenPrice);
    return stocks        
    }
}

export function OperateOnStock(operation, identifier){
    if (operation !== 'buy' && operation !== 'sell'){
        console.log(`Incorrect operation`);
        return 
    }
    if (undefined == stockMarket.stocks.find(stock => stock.id === identifier || stock.name === identifier)){
        console.log(`is not find`);
        return 
    }
    let amount = input(`Quantity of units`)
    if (Number.isNaN(Number(amount))){
        console.log(`is not a number`);
        return         
    }
    amount = Number(amount)
    updatingInventory(operation,identifier, amount)
    updatingPriceFivePercent(operation,identifier)
    updatingPriceOnePercent(operation,identifier)
}
        
function updatingInventory(operation,identifier,amount){
    const index = stockMarket.stocks.findIndex(stock => stock.id === identifier || stock.name === identifier)
    if(operation === 'buy')
        stockMarket.stocks[index].availableStocks -= amount
    else
        stockMarket.stocks[index].availableStocks += amount
    stockMarket.lastUpdated = new Date()
}

function updatingPriceFivePercent(operation,identifier){
    const index = stockMarket.stocks.findIndex(stock => stock.id === identifier || stock.name === identifier)
    const fivePercent = (stockMarket.stocks[index].currentPrice / 100) * 5
    stockMarket.stocks[index].previousPrices.push(stockMarket.stocks[index].currentPrice)
    if(operation === 'buy'){
        stockMarket.stocks[index].currentPrice += fivePercent        
    } 
    else{
        stockMarket.stocks[index].currentPrice -= fivePercent
    }
        
    stockMarket.lastUpdated = new Date()
}

function updatingPriceOnePercent(operation,identifier){
    const index = stockMarket.stocks.findIndex(stock => stock.id === identifier || stock.name === identifier)
    const onePercent = (stockMarket.stocks[index].currentPrice / 100)
    const category = stockMarket.stocks[index].category
        stockMarket.stocks.forEach(stock => {
            stock.previousPrices.push(stock.currentPrice)
            if(stock.category === category && stock !== stockMarket.stocks[index]){
                if(operation === 'buy'){
                    stock.previousPrices.push(stock.currentPrice)
                    stock.currentPrice += onePercent                    
                }
                else{
                    stock.previousPrices.push(stock.currentPrice)
                    stock.currentPrice -= onePercent                    
                }
            }
            });
    stockMarket.lastUpdated = new Date()
}