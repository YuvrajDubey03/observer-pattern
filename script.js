class YoutubeChannel {
    constructor(){
      this.subscribers = [];        
    }
    subscribe(user){
        this.subscribers.push(user);
        user.update(`${user.name}Subscribed successfully`);

    }
    unsubscribe(user){
        this.subscribers = this.subscribers.filter(subscriber => subscriber !== user);
        user.update(`${user.name}Unsubscribed successfully`);
    }
    notify(message){
        this.subscribers.forEach(subscriber => subscriber.update(message));
    }
}
class User {
    constructor(name){
        this.name = name;
    }
    update(data){
        console.log(`${this.name}  ${data}`);
    }
}

let rageofficial = new YoutubeChannel();
let user1 = new User("rishabh ");
let user2 = new User("sheriyan ");
rageofficial.subscribe(user1);
rageofficial.subscribe(user2);
rageofficial.notify("New video uploaded!");
