#include <WiFi.h>
#include <PubSubClient.h>

const char* ssid = "YOUR_WIFI";
const char* password = "YOUR_PASSWORD";
const char* mqtt_server = "broker.hivemq.com";

WiFiClient espClient;
PubSubClient client(espClient);

const int relayPin = 2;  
String deviceName = "light1";

void callback(char* topic, byte* payload, unsigned int length) {
  String message;
  for (int i = 0; i < length; i++) message += (char)payload[i];

  if (String(topic).endsWith("/command")) {
    if (message.indexOf("ON") != -1) {
      digitalWrite(relayPin, HIGH);
      client.publish("home/light1/status", "{\"device\":\"light1\", \"status\":\"ON\"}");
    } else {
      digitalWrite(relayPin, LOW);
      client.publish("home/light1/status", "{\"device\":\"light1\", \"status\":\"OFF\"}");
    }
  }
}

void reconnect() {
  while (!client.connected()) {
    if (client.connect("ESP32Client")) {
      client.subscribe("home/light1/command");
    } else {
      delay(2000);
    }
  }
}

void setup() {
  pinMode(relayPin, OUTPUT);
  Serial.begin(115200);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  client.setServer(mqtt_server, 1883);
  client.setCallback(callback);
}

void loop() {
  if (!client.connected()) reconnect();
  client.loop();
}
