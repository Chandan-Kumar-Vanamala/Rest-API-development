package au.com.telstra.simcardactivator;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ActuatorClient {
    
    @Autowired
    private RestTemplate restTemplate;

    private final static String ACTUATOR_URL="http://localhost:8082/actuate/customer";

    public String notify(CustomerDTO customerDTO)
    {
        return restTemplate.postForObject(ACTUATOR_URL,customerDTO,String.class);
    }
}
