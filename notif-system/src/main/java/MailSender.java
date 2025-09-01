import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

import java.nio.charset.StandardCharsets;

import org.eclipse.microprofile.reactive.messaging.Incoming;

import io.quarkus.mailer.Mail;
import io.quarkus.mailer.Mailer;
import io.quarkus.mailer.reactive.ReactiveMailer;
import io.smallrye.common.annotation.Blocking;
import io.smallrye.mutiny.Uni;

//le tuto :https://quarkus.io/guides/rabbitmq
@ApplicationScoped
public class MailSender {
    @Inject ReactiveMailer reactiveMailer; 
    @Incoming("mailrequest")                                
    public Uni<Void> process(byte[] message) throws InterruptedException {
        String quoteRequest = new String(message, StandardCharsets.UTF_8);
        quoteRequest = (String) quoteRequest.subSequence(1, quoteRequest.length()-1);
        String[] mail = quoteRequest.split("<///>");
        return reactiveMailer.send(                         
            Mail.withText(mail[0],
                "Do not reply notify-system",
                mail[1]
            )
        );
    }

}