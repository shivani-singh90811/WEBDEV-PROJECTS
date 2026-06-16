// Smart Classroom Automation - Final Competition Code

int pirPin = 2;      // PIR sensor OUT pin
int ldrPin = A0;     // LDR analog pin
int relayPin = 7;    // Relay IN pin

int lightThreshold = 600;  // Threshold for dark detection (calibrate as per room)

void setup() {
  pinMode(pirPin, INPUT);
  pinMode(relayPin, OUTPUT);

  digitalWrite(relayPin, HIGH); // Relay OFF initially

  Serial.begin(9600);
}

void loop() {
  int motion = digitalRead(pirPin);         // Read PIR
  int lightValue = analogRead(ldrPin);      // Read LDR

  Serial.print("Motion: ");
  Serial.print(motion);
  Serial.print("  Light: ");
  Serial.println(lightValue);

  // Logic: Turn ON light only if motion detected AND dark
  if (motion == 1 && lightValue > lightThreshold) {
    digitalWrite(relayPin, LOW);  // Relay ON → Light ON
  } else {
    digitalWrite(relayPin, HIGH); // Relay OFF → Light OFF
  }

  delay(300);  // Short delay for stability
}