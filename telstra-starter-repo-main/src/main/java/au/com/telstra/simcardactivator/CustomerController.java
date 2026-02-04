package au.com.telstra.simcardactivator;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/customer")
public class CustomerController {
    
    @Autowired
    public ActuatorClient actuatorClient;

    @PostMapping
    public String receiveCustomer(@RequestBody CustomerDTO customerDTO)
    {
        System.out.println("This is Customer service (the entry point) Received Customer"+customerDTO.getIccid());

        String response=actuatorClient.notify(customerDTO);

        return response;
    }
}
