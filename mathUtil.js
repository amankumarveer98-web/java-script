class user{
    constructor(name) {
        this.name = name;
    }
    static talk(user) {
        console.log(`hello, ${user.name} Now you can talk !`);

    }
}

const u1 = new user("Banrkas");         // name, talk()    // 100 byte
user.talk(u1);

// const u2 = new user("Sachiv ji");    // name, talk()   // 100 byte
// u2.talk();

// const u3 = new user("Prahlad");     // name, talk()   // 100 byte
// u3.talk();