# Amazon SNS

➢SNS is a fast flexible ,fully manages , push notification services ➢ It is a web services that co-ordinate and manage the delivery or

Sending of message to the subscribing end points or clients ➢It allow individual message or fan-out message to a large number of

Recipients or to others distributed aws services ➢Message publish to an SNS topics will be delivered to the subscriber

Immediately ➢Inexpensive pay as you go model no upfront cost ➢Reliable at least three copies of the data store across multiple AZ in region ➢It is a way of sending message when you are autoscaing , it triggers as sns

Services , which will email you that your ec2 instance is growing

➢Publisher

oSns topic

- Lambda
- Sqs
- http/s
- email
- sms

➢Publisher => publisher are also know as Producer that produce and send the message to the sns

which is a logical access point ➢Subscribers => subscribers such as web server email address ,amazon,

oSqs queue , AWS lambda receive the message or notification from the sns over one of the

supported protocol

Step 1

![Amazon SNS — figure 1](./images/sns-01.png)

Step 2

![Amazon SNS — figure 2](./images/sns-02.jpg)

Or search SNS

Step 3 => create topic

![Amazon SNS — figure 3](./images/sns-03.png)

Step 4 , on default setting create topic

![Amazon SNS — figure 4](./images/sns-04.png)

Step 5 : Now we have to create the subscription ,

![Amazon SNS — figure 5](./images/sns-05.png)

Step 6 : we have to choose protocol as per our requirement

![Amazon SNS — figure 6](./images/sns-06.png)

Step 7 we have also fill the end point email

![Amazon SNS — figure 7](./images/sns-07.png)

Step 8 congratulations our subscription created

![Amazon SNS — figure 8](./images/sns-08.png)

Step 9 : now we receive a subscription Verification mail on our Gmail

See the status

![Amazon SNS — figure 9](./images/sns-09.png)

Step 10 Now go back to topic

![Amazon SNS — figure 10](./images/sns-10.png)

Step 11 : Click on publish message

![Amazon SNS — figure 11](./images/sns-11.png)

Step 12 Enter subject

![Amazon SNS — figure 12](./images/sns-12.png)

Step 13 add message body

![Amazon SNS — figure 13](./images/sns-13.png)

Step 14 : our message publish

![Amazon SNS — figure 14](./images/sns-14.jpg)

Step 15 : 🎊 congratulations , wow party to Banta hai , message receive on Gmail ,

Do mistake , so that you learn

![Amazon SNS — figure 15](./images/sns-15.png)

## Text Messaging

Step 16: Now we see the text messaging

![Amazon SNS — figure 16](./images/sns-16.jpg)

Step 17 : Click on publish message

![Amazon SNS — figure 17](./images/sns-17.png)

Step 18 : fill the phone number and all require information

![Amazon SNS — figure 18](./images/sns-18.png)

Step 19 : we received the verification code

![Amazon SNS — figure 19](./images/sns-19.png)

Step 20 : Now we have to Type the Message

![Amazon SNS — figure 20](./images/sns-20.png)

Step 21: congratulations our message receive on our phone numbers

![Amazon SNS — figure 21](./images/sns-21.jpg)
