const cart=["shoes", "pant", "kurta"];

api.createOrder(cart, function(){
    api.processPayment( function(){
        api.orderSummery();
        api.updateWallet() {
            consolr.log("updated wallet");
        }
    })
});


// 0. importance of callbackfunctions
//  1.issues with callback functions
//         a.callback functions ***** nested call backs
//         b.inversion of callback function (blindlly trusting callbackfunctions)