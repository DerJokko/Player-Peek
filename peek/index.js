/// <reference types="../CTAutocomplete" />

const Multithreading = Java.type("gg.essential.api.utils.Multithreading");

export default class Async {
    static run(runnable) {
        return new PromiseInstance(runnable);
    }

    static schedule(runnable, time) {
        return new PromiseInstance(runnable, time);
    }
}

class PromiseInstance {
    constructor(runnable, time) {
        this.finished = false;
        if (time) {
            Multithreading.schedule(() => {
                runnable();
                this.finished = true;
            }, time, java.util.concurrent.TimeUnit.MILLISECONDS);
        } else {
            Multithreading.runAsync(() => {
                runnable();
                this.finished = true;
            });
        }
    }

    isFinished() {
        return this.finished;
    }
}

function getPlayerProfile(player, callback) {
    // Use Async.run to run the task asynchronously
    Async.run(() => {
        try {
            let url = new java.net.URL("https://sky.shiiyu.moe/api/v2/profile/" + player);
            let conn = url.openConnection();
            conn.setRequestMethod("GET");
            conn.setRequestProperty("User-Agent", "Mozilla/5.0");
            conn.setRequestProperty("Accept", "application/json");

            // Stream for response
            let inputStream = new java.io.BufferedReader(new java.io.InputStreamReader(conn.getInputStream()));
            let response = "";
            let line;
            while ((line = inputStream.readLine()) !== null) {
                response += line;
            }
            inputStream.close();

            // Parse JSON and invoke the callback with the profile data
            let profileData = JSON.parse(response);
            callback(profileData);
        } catch (error) {
            console.error("Fehler:", error);
            callback(null); // Return null if error
        }
    });
}


// Function to format the net worth into readable strings
function formatNetWorth(value) {
    if (value >= 1e12) {
        return (value / 1e12).toFixed(1) + "T";  // Trillions
    } else if (value >= 1e9) {
        return (value / 1e9).toFixed(1) + "b";  // Billions
    } else if (value >= 1e6) {
        return (value / 1e6).toFixed(1) + "m";  // Millions
    } else if (value >= 1e3) {
        return (value / 1e3).toFixed(1) + "k";  // Thousands
    } else {
        return value.toString();  // If it's less than 1000, just return the number
    }
}

function print_stats_of(player) {
    getPlayerProfile(player, (profileData) => {
        if (profileData && profileData.profiles) {
            let profiles = profileData.profiles;

            let textComponents = [];
            
            for (let profileId in profiles) {
                let profile = profiles[profileId];
                if (profile.data && profile.data.networth && profile.data.skills) {
                    let netWorthData = profile.data.networth;
                    let soulboundNetWorth = netWorthData.networth;
                    let unsoulboundNetWorth = netWorthData.unsoulboundNetworth;

                    let formattedSoulboundNetWorth = formatNetWorth(soulboundNetWorth);
                    let formattedUnsoulboundNetWorth = formatNetWorth(unsoulboundNetWorth);

                    let averageSkillLevel = profile.data.skills.averageSkillLevel;
                    let roundedSkillLevel = averageSkillLevel.toFixed(1);

                    let profileLink = new TextComponent(`  &r&3${profile.cute_name}: &r&6${formattedUnsoulboundNetWorth} &r&b| &r&7${formattedSoulboundNetWorth} &r&b| &r&2${roundedSkillLevel}`);
                    profileLink.setClick("open_url", `https://stats.tem.cx/player/${player}/${profile.cute_name}`);
                    profileLink.setHover("show_text", "Click to open link");

                    textComponents.push(profileLink);
                } else {
                    let errorMessage = new TextComponent(`Data Error for profile: ${profile.cute_name}`);
                    textComponents.push(errorMessage);
                }
            }
            ChatLib.chat(`\n` + ` &r&bStats for ` + player)
            textComponents.forEach(textComp => {
                ChatLib.chat(textComp);
            });
            ChatLib.chat("")
        } else {
            ChatLib.chat(`Failed to retrieve profile data for ${player}`);
        }
    });
}






register("command", (player) => {
    if (player === 'self') {
       print_stats_of(Player.getName()); 
    } else {
        print_stats_of(player); 
    }
}).setName("peekplayer").setAliases("pep");
